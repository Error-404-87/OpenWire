package com.dispatches.rewindwidget;

import android.app.AlertDialog;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Intent;
import android.content.ClipData;
import android.app.Activity;
import java.io.InputStream;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.WindowManager;
import android.widget.*;
import java.util.List;

public final class SetupActivity extends Activity {
    private LinearLayout root;private EditText hub,note;private String importStatus="";private static final int PICK_SNAPSHOT=42;
    @Override public void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);render();if(b==null)handleIntent(getIntent());}
    @Override protected void onNewIntent(Intent intent){super.onNewIntent(intent);setIntent(intent);render();handleIntent(intent);}
    private void text(String s,float size){TextView t=new TextView(this);t.setText(s);t.setTextSize(size);t.setTextColor(Color.rgb(238,239,232));t.setPadding(0,5,0,8);root.addView(t);}
    private void button(String s,Runnable action){Button b=new Button(this);b.setText(s);b.setAllCaps(false);b.setOnClickListener(v->action.run());root.addView(b);}
    private void render(){
        ScrollView scroll=new ScrollView(this);root=new LinearLayout(this);root.setOrientation(LinearLayout.VERTICAL);int pad=(int)(20*getResources().getDisplayMetrics().density);root.setPadding(pad,pad,pad,pad);root.setBackgroundColor(Color.rgb(16,28,43));scroll.addView(root);setContentView(scroll);scroll.setOnApplyWindowInsetsListener((view,insets)->{view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());return insets;});scroll.requestApplyInsets();
        text("DISPATCHES / DOT REWIND",24);text("Native home-screen widget 0.3",18);
        text("Your private hub is ready. Tap Refresh / import, sign in if prompted, then send the snapshot to this app. It refreshes manually; no account token is stored.",15);
        hub=new EditText(this);hub.setSingleLine(true);hub.setInputType(android.text.InputType.TYPE_CLASS_TEXT|android.text.InputType.TYPE_TEXT_VARIATION_URI);hub.setHint("Your private HTTPS /reminders URL");hub.setText(WidgetStore.configuredHub(this));
        button("Refresh / import widget data",()->refreshHub());
        if(WidgetStore.configuredHub(this).isEmpty()){root.addView(hub);}else{text("Private hub preconfigured. No address entry needed.",14);button("Change private hub address",()->{if(hub.getParent()==null)root.addView(hub,Math.min(4,root.getChildCount()));hub.requestFocus();});}
        button("Open private hub without refreshing",()->openHub(false));
        WidgetStore.Snapshot s=WidgetStore.read(this);
        if(s==null){text("NOT IMPORTED — no cloud data on this device yet.",18);text("Tap Refresh widget data, then Send to Android widget, choose Dispatches Rewind and confirm Import. If the share sheet fails, download the snapshot instead and use Import downloaded snapshot below.",15);}
        else {text("IMPORTED — "+java.text.DateFormat.getDateTimeInstance().format(new java.util.Date(s.created)),18);text(s.todos+" open items · "+s.events+" upcoming outings · "+s.school+" saved school note entries",17);if(!s.schoolDate.isEmpty())text("School briefing: "+s.schoolDate+". Open the private hub for the Running Agenda; note bodies are never copied.",14);text((s.todoTitles.size()+s.eventTitles.size())+" task/outing titles stored. Refresh reopens the hub and collects a new snapshot when you share it.",14);}
        if(!importStatus.isEmpty())text(importStatus,15);
        button("Import downloaded snapshot",()->pickSnapshot());
        button("Paste snapshot (only if needed)",()->{EditText box=new EditText(this);box.setMinLines(4);new AlertDialog.Builder(this).setTitle("Paste snapshot JSON").setView(box).setPositiveButton("Review",(d,w)->review(box.getText().toString())).setNegativeButton("Cancel",null).show();});
        Switch show=new Switch(this);show.setText("Show task, outing and local note titles on home screen");show.setTextColor(Color.WHITE);show.setChecked(WidgetStore.prefs(this).getBoolean("showTitles",false));root.addView(show);
        show.setOnCheckedChangeListener((v,on)->{if(!on){WidgetStore.prefs(this).edit().putBoolean("showTitles",false).apply();RewindWidget.refresh(this);return;}new AlertDialog.Builder(this).setTitle("Titles are visible to anyone viewing your home screen").setMessage("School note bodies never appear here. Avoid student names or other sensitive information.").setPositiveButton("Show titles",(d,w)->{WidgetStore.prefs(this).edit().putBoolean("showTitles",true).apply();RewindWidget.refresh(this);}).setNegativeButton("Keep hidden",(d,w)->{show.setChecked(false);}).setOnCancelListener(d->show.setChecked(false)).show();});
        note=new EditText(this);note.setHint("Add a note (local only)");note.setSingleLine(true);root.addView(note);
        button("+ Save local note",()->{String n=WidgetPages.safeTitle(note.getText().toString());List<String> rows=WidgetStore.local(this);if(n.isEmpty()||n.length()>160||rows.size()>=50){toast("Enter a note up to 160 characters; maximum 50 local notes.");return;}rows.add(0,n);WidgetStore.saveLocal(this,rows);RewindWidget.refresh(this);render();});
        List<String> rows=WidgetStore.local(this);for(int i=0;i<rows.size();i++){final int ix=i;text("• "+rows.get(i),15);button("Delete local note",()->new AlertDialog.Builder(this).setTitle("Delete this local note?").setPositiveButton("Delete",(d,w)->{List<String> a=WidgetStore.local(this);if(ix<a.size()){a.remove(ix);WidgetStore.saveLocal(this,a);}RewindWidget.refresh(this);render();}).setNegativeButton("Cancel",null).show());}
        button("Add native widget to home screen",()->{AppWidgetManager m=AppWidgetManager.getInstance(this);if(m.isRequestPinAppWidgetSupported()){if(!m.requestPinAppWidget(new ComponentName(this,RewindWidget.class),null,null))toast("Long-press home screen → Widgets → Dispatches Rewind.");}else toast("Long-press home screen → Widgets → Dispatches Rewind.");});
        button("Remove imported snapshot",()->new AlertDialog.Builder(this).setTitle("Remove imported snapshot?").setMessage("Local notes and private hub URL are kept. Your Site data is untouched.").setNegativeButton("Cancel",null).setPositiveButton("Remove",(d,w)->{WidgetStore.prefs(this).edit().remove("snapshot").apply();RewindWidget.refresh(this);render();}).show());
    }
    private void handleIntent(Intent i){
        if(!Intent.ACTION_SEND.equals(i.getAction()))return;
        String type=i.getType();if(!"text/plain".equals(type)&&!"application/json".equals(type)){fail("Unsupported share format.");return;}
        CharSequence v=i.getCharSequenceExtra(Intent.EXTRA_TEXT);
        if(v!=null&&!v.toString().trim().isEmpty()){review(v.toString());return;}
        Uri uri=i.getParcelableExtra(Intent.EXTRA_STREAM);
        if(uri==null){ClipData clip=i.getClipData();if(clip!=null&&clip.getItemCount()==1)uri=clip.getItemAt(0).getUri();}
        if(uri==null){fail("The browser did not send the snapshot. Download the snapshot file and choose Import downloaded snapshot.");return;}
        importUri(uri);
    }
    private void pickSnapshot(){
        try{Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*").addCategory(Intent.CATEGORY_OPENABLE).putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"application/json","text/plain","application/octet-stream"});startActivityForResult(i,PICK_SNAPSHOT);}
        catch(Exception ex){fail("File picker unavailable. Try sending the snapshot from your private hub.");}
    }
    @Override protected void onActivityResult(int request,int result,Intent data){super.onActivityResult(request,result,data);if(request!=PICK_SNAPSHOT)return;if(result==RESULT_OK&&data!=null&&data.getData()!=null)importUri(data.getData());}
    private void importUri(Uri uri){
        if(!"content".equals(uri.getScheme())){fail("Choose a local snapshot document from the Android file picker.");return;}
        importStatus="Reading selected snapshot…";render();
        new Thread(()->{
            try(InputStream in=getContentResolver().openInputStream(uri);ByteArrayOutputStream out=new ByteArrayOutputStream()){
                if(in==null)throw new java.io.IOException("File is unavailable");
                byte[] buf=new byte[1024];for(int n;(n=in.read(buf))>=0;){if(n==0)continue;if(out.size()+n>48000)throw new java.io.IOException("Snapshot too large");out.write(buf,0,n);}
                String raw=new String(out.toByteArray(),StandardCharsets.UTF_8);runOnUiThread(()->review(raw));
            }catch(Exception e){runOnUiThread(()->fail("Couldn't read the selected snapshot. Download a fresh copy in the private hub."));}
        },"rewind-snapshot-import").start();
    }
    private void refreshHub(){
        String h=WidgetStore.safeHub(hub.getText().toString());if(h==null||h.isEmpty()){fail("Enter your private HTTPS /reminders URL first.");return;}
        WidgetStore.prefs(this).edit().putString("hub",h).apply();openHub(true);
    }
    private void openHub(boolean refresh){
        String h=WidgetStore.configuredHub(this);if(h==null||h.isEmpty()){fail("Set your private hub address first.");return;}
        try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(h+"?compact=1"+(refresh?"&widget=1":""))));}catch(Exception e){fail("No browser could open the private hub.");}
    }
    private void review(String raw){
        try{
            final WidgetStore.Snapshot s=WidgetStore.parse(raw);
            WidgetStore.Snapshot previous=WidgetStore.read(this);
            boolean stale=previous!=null&&s.created<previous.created;
            String message=(stale?"Warning: this snapshot is older than the currently imported copy.\n":"")+"Retrieved "+s.todos+" open items, "+s.events+" outings and "+s.school+" saved school note entries.\nFrom "+java.text.DateFormat.getDateTimeInstance().format(new java.util.Date(s.created))+".\nThis replaces the previous copy only; school text and web credentials are never imported.";
            LinearLayout panel=new LinearLayout(this);panel.setOrientation(LinearLayout.VERTICAL);panel.setPadding(28,4,28,4);
            TextView description=new TextView(this);description.setText(message);panel.addView(description);
            CheckBox titles=new CheckBox(this);titles.setText("Store and show supplied task and outing titles on the home screen (visible to anyone viewing your phone).");
            titles.setEnabled(!s.todoTitles.isEmpty()||!s.eventTitles.isEmpty());titles.setChecked(titles.isEnabled()&&WidgetStore.prefs(this).getBoolean("showTitles",false));panel.addView(titles);
            if(!titles.isEnabled()){TextView info=new TextView(this);info.setText("This snapshot contains counts only. To see titles, enable Include task and outing titles in the private hub before sending.");panel.addView(info);}
            importStatus="Snapshot received — confirm Import.";render();
            new AlertDialog.Builder(this).setTitle("Review retrieved data").setView(panel).setNegativeButton("Cancel",(d,w)->{importStatus="Import canceled; previous data kept.";render();}).setPositiveButton("Import snapshot",(d,w)->{
                try{
                    WidgetStore.save(this,s,titles.isChecked());if(titles.isChecked())WidgetStore.prefs(this).edit().putBoolean("showTitles",true).commit();
                    WidgetStore.Snapshot check=WidgetStore.read(this);
                    if(check==null||check.created!=s.created||check.todos!=s.todos||check.events!=s.events||check.school!=s.school)throw new IllegalStateException("Snapshot did not verify");
                    RewindWidget.refresh(this);importStatus="Imported successfully: "+s.todos+" open items, "+s.events+" outings, "+s.school+" school notes. Existing widget refreshed.";render();toast("Snapshot imported and widget refreshed.");
                }catch(Exception ex){fail("Import did not verify. Download a fresh snapshot and try again.");}
            }).show();
        }catch(Exception ex){fail("Not a valid Rewind widget snapshot. In your private hub tap Refresh and send/download a fresh snapshot.");}
    }
    private void fail(String message){importStatus=message;render();toast(message);}
    private void toast(String message){Toast.makeText(this,message,Toast.LENGTH_LONG).show();}
}
