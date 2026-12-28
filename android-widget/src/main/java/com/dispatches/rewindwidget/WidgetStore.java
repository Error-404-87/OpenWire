package com.dispatches.rewindwidget;

import android.content.Context;
import android.content.SharedPreferences;
import org.json.JSONArray;
import org.json.JSONObject;
import org.json.JSONException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.net.URI;
import java.time.Instant;
import java.time.LocalDate;

final class WidgetStore {
    static final String SCHEMA="dot-rewind-widget/v1";
    static SharedPreferences prefs(Context c){return c.getSharedPreferences("rewind_widget",Context.MODE_PRIVATE);}
    static final class Snapshot {
        final int todos,events,school;final List<String> todoTitles,eventTitles;final String schoolDate;final long created;
        Snapshot(int todos,int events,int school,List<String> t,List<String> e,String date,long created){
            this.todos=todos;this.events=events;this.school=school;todoTitles=t;eventTitles=e;schoolDate=date;this.created=created;
        }
    }
    static int count(JSONObject o,String k)throws JSONException{
        Object v=o.get(k);if(!(v instanceof Number))throw new JSONException("Invalid count");
        double d=((Number)v).doubleValue();if(!Double.isFinite(d)||d<0||d>10000||d!=Math.rint(d))throw new JSONException("Invalid count");
        return (int)d;
    }
    static List<String> rows(JSONObject o,String k,int total)throws Exception{
        JSONArray a=o.optJSONArray(k);if(a==null){if(o.has(k))throw new JSONException("Invalid titles");return Collections.emptyList();}
        if(a.length()>6||a.length()>total)throw new JSONException("Too many titles");
        List<String> result=new ArrayList<>();
        for(int i=0;i<a.length();i++){Object v=a.get(i);if(!(v instanceof String)||((String)v).length()>160)throw new JSONException("Invalid title");String t=WidgetPages.safeTitle((String)v);if(t.isEmpty())throw new JSONException("Empty title");result.add(t);}
        return result;
    }
    static Snapshot parse(String raw)throws Exception{
        if(raw==null||raw.length()>12000)throw new JSONException("Snapshot is too large");
        JSONObject o=new JSONObject(raw);if(!SCHEMA.equals(o.optString("schema")))throw new JSONException("Not a Rewind widget snapshot");
        for(java.util.Iterator<String> it=o.keys();it.hasNext();){String k=it.next();if(!java.util.Arrays.asList("schema","createdAt","todoCount","eventCount","schoolCount","schoolDate","todoTitles","eventTitles").contains(k))throw new JSONException("Unsupported snapshot field: "+k);}
        int t=count(o,"todoCount"),e=count(o,"eventCount"),s=count(o,"schoolCount");
        long created=Instant.parse(o.getString("createdAt")).toEpochMilli();if(created<0||created>System.currentTimeMillis()+3600000L)throw new JSONException("Invalid snapshot timestamp");
        String date=o.optString("schoolDate","");if(!date.isEmpty())LocalDate.parse(date);
        return new Snapshot(t,e,s,rows(o,"todoTitles",t),rows(o,"eventTitles",e),date,created);
    }
    static Snapshot read(Context c){try{return parse(prefs(c).getString("snapshot",null));}catch(Exception ignored){return null;}}
    static void save(Context c,Snapshot s,boolean saveTitles)throws JSONException{
        JSONObject o=new JSONObject();o.put("schema",SCHEMA);o.put("createdAt",Instant.ofEpochMilli(s.created).toString());o.put("todoCount",s.todos);o.put("eventCount",s.events);o.put("schoolCount",s.school);o.put("schoolDate",s.schoolDate);
        if(saveTitles){o.put("todoTitles",new JSONArray(s.todoTitles));o.put("eventTitles",new JSONArray(s.eventTitles));}
        if(!prefs(c).edit().putString("snapshot",o.toString()).commit())throw new JSONException("Could not save snapshot");
    }
    static List<String> local(Context c){
        ArrayList<String> rows=new ArrayList<>();try{JSONArray a=new JSONArray(prefs(c).getString("localNotes","[]"));for(int i=0;i<a.length()&&i<50;i++)rows.add(a.getString(i));}catch(Exception ignored){}return rows;
    }
    static void saveLocal(Context c,List<String> rows){prefs(c).edit().putString("localNotes",new JSONArray(rows).toString()).commit();}
    static String configuredHub(Context c){
        String stored=safeHub(prefs(c).getString("hub",""));if(stored!=null&&!stored.isEmpty())return stored;
        String bundled=safeHub(c.getString(R.string.default_hub_url));return bundled==null?"":bundled;
    }
    static String safeHub(String value){
        if(value==null||value.trim().isEmpty())return "";
        try{
            URI u=new URI(value.trim());if(!"https".equalsIgnoreCase(u.getScheme())||u.getHost()==null||u.getUserInfo()!=null||u.getFragment()!=null||!("/reminders".equals(u.getPath())||"/reminders/".equals(u.getPath())))return null;
            if(u.getQuery()!=null){for(String flag:u.getQuery().split("&"))if(!java.util.Arrays.asList("compact=1","widget=1","add=1").contains(flag))return null;}
            return new URI("https",null,u.getHost(),u.getPort(),"/reminders",null,null).toASCIIString();
        }catch(Exception ex){return null;}
    }
}
