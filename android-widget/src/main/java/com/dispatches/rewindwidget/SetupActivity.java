package com.dispatches.rewindwidget;

import android.app.Activity;
import android.app.AlertDialog;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.WindowManager;
import android.widget.*;
import java.util.List;

public final class SetupActivity extends Activity {
    private LinearLayout root;private EditText hub,note;
    @Override public void onCreate(Bundle b){super.onCreate(b);getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);render();if(b==null)handleIntent(getIntent());}
    @Override protected void onNewIntent(Intent intent){super.onNewIntent(intent);setIntent(intent);render();handleIntent(intent);}
    private void text(String s,float size){TextView t=new TextView(this);t.setText(s);t.setTextSize(size);t.setTextColor(Color.rgb(238,239,232));t.setPadding(0,5,0,8);root.addView(t);}
    private void button(String s,Runnable action){Button b=new Button(this);b.setText(s);b.setAllCaps(false);b.setOnClickListener(v->action.run());root.addView(b);}
    private void render(){
        ScrollView scroll=new ScrollView(this);root=new LinearLayout(this);root.setOrientation(LinearLayout.VERTICAL);int pad=(int)(20*getResources().getDisplayMetrics().density);root.setPadding(pad,pad,pad,pad);root.setBackgroundColor(Color.rgb(16,28,43));scroll.addView(root);setContentView(scroll);scroll.setOnApplyWindowInsetsListener((view,insets)->{view.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());return insets;});scroll.requestApplyInsets();
        text("DISPATCHES / DOT REWIND",24);text("Native home-screen widget preview",18);
        text("This companion is offline. It never signs into the Site or holds an account token. Nothing syncs automatically. Import a snapshot explicitly from your signed-in private hub.",15);
        hub=new EditText(this);hub.setSingleLine(true);hub.setInputType(android.text.InputType.TYPE_CLASS_TEXT|android.text.InputType.TYPE_TEXT_VARIATION_URI);hub.setHint("Your private HTTPS /reminders URL");hub.setText(WidgetStore.prefs(this).getString("hub",""));root.addView(hub);
        button("Save private hub address",()->{String value=WidgetStore.safeHub(hub.getText().toString());if(value==null){toast("Enter an HTTPS URL ending /reminders, without a query or password.");return;}WidgetStore.prefs(this).edit().putString("hub",value).apply();toast("Saved on this device only.");});
        button("Open private hub in browser",()->openHub());
        WidgetStore.Snapshot s=WidgetStore.read(this);text(s==null?"No snapshot yet":"Snapshot: "+java.text.DateFormat.getDateTimeInstance().format(new java.util.Date(s.created))+" · "+s.todos+" open items · "+s.events+" outings · "+s.school+" school notes",15);
        button("Paste widget snapshot",()->{EditText box=new EditText(this);box.setMinLines(4);new AlertDialog.Builder(this).setTitle("Paste snapshot JSON").setView(box).setPositiveButton("Review",(d,w)->review(box.getText().toString())).setNegativeButton("Cancel",null).show();});
        Switch show=new Switch(this);show.setText("Show task, outing and local note titles on home screen");show.setTextColor(Color.WHITE);show.setChecked(WidgetStore.prefs(this).getBoolean("showTitles",false));root.addView(show);
        show.setOnCheckedChangeListener((v,on)->{if(!on){WidgetStore.prefs(this).edit().putBoolean("showTitles",false).apply();RewindWidget.refresh(this);return;}new AlertDialog.Builder(this).setTitle("Titles are visible to anyone viewing your home screen").setMessage("School note bodies never appear here. Avoid student names or other sensitive information.").setPositiveButton("Show titles",(d,w)->{WidgetStore.prefs(this).edit().putBoolean("showTitles",true).apply();RewindWidget.refresh(this);}).setNegativeButton("Keep hidden",(d,w)->{show.setChecked(false);}).setOnCancelListener(d->show.setChecked(false)).show();});
        note=new EditText(this);note.setHint("Add a note (local only)");note.setSingleLine(true);root.addView(note);
        button("+ Save local note",()->{String n=WidgetPages.safeTitle(note.getText().toString());List<String> rows=WidgetStore.local(this);if(n.isEmpty()||n.length()>160||rows.size()>=50){toast("Enter a note up to 160 characters; maximum 50 local notes.");return;}rows.add(0,n);WidgetStore.saveLocal(this,rows);RewindWidget.refresh(this);render();});
        List<String> rows=WidgetStore.local(this);for(int i=0;i<rows.size();i++){final int ix=i;text("• "+rows.get(i),15);button("Delete local note",()->new AlertDialog.Builder(this).setTitle("Delete this local note?").setPositiveButton("Delete",(d,w)->{List<String> a=WidgetStore.local(this);if(ix<a.size()){a.remove(ix);WidgetStore.saveLocal(this,a);}RewindWidget.refresh(this);render();}).setNegativeButton("Cancel",null).show());}
        button("Add native widget to home screen",()->{AppWidgetManager m=AppWidgetManager.getInstance(this);if(m.isRequestPinAppWidgetSupported()){if(!m.requestPinAppWidget(new ComponentName(this,RewindWidget.class),null,null))toast("Long-press home screen → Widgets → Dispatches Rewind.");}else toast("Long-press home screen → Widgets → Dispatches Rewind.");});
        button("Remove imported snapshot",()->new AlertDialog.Builder(this).setTitle("Remove imported snapshot?").setMessage("Local notes and private hub URL are kept. Your Site data is untouched.").setNegativeButton("Cancel",null).setPositiveButton("Remove",(d,w)->{WidgetStore.prefs(this).edit().remove("snapshot").apply();RewindWidget.refresh(this);render();}).show());
    }
    private void handleIntent(Intent i){
        if(Intent.ACTION_SEND.equals(i.getAction())&&"text/plain".equals(i.getType())){
            CharSequence v=i.getCharSequenceExtra(Intent.EXTRA_TEXT);if(v!=null)review(v.toString());
        }
    }
    private void openHub(){
        String h=WidgetStore.safeHub(WidgetStore.prefs(this).getString("hub",""));if(h==null||h.isEmpty()){toast("Set your private hub address first.");return;}
        try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(h+"?compact=1")));}catch(Exception e){toast("No browser could open the private hub.");}
    }
    private void review(String raw){
        try{
            WidgetStore.Snapshot s=WidgetStore.parse(raw);
            String message="Replace the previous device snapshot with "+s.todos+" open items, "+s.events+" outings and "+s.school+" school note count. School text and web credentials are never imported. This is a manual copy, not sync.";
            boolean[] saveTitles={false};
            String[] choice={"Also store the provided task and outing titles"};
            new AlertDialog.Builder(this).setTitle("Import "+s.todos+" tasks, "+s.events+" outings, "+s.school+" school notes?")
              .setMultiChoiceItems(choice,saveTitles,(d,which,checked)->saveTitles[0]=checked)
              .setNeutralButton("Details",(d,w)->{toast(message);review(raw);})
              .setNegativeButton("Cancel",null).setPositiveButton("Import snapshot",(d,w)->{try{WidgetStore.save(this,s,saveTitles[0]);RewindWidget.refresh(this);render();toast("Imported manual snapshot.");}catch(Exception ex){toast("Import failed. Previous data was kept.");}}).show();
        }catch(Exception ex){toast("Not a valid Rewind widget snapshot.");}
    }
    private void toast(String message){Toast.makeText(this,message,Toast.LENGTH_LONG).show();}
}
