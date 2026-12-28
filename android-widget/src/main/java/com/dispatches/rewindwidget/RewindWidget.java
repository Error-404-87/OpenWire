package com.dispatches.rewindwidget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.widget.RemoteViews;
import java.text.DateFormat;
import java.util.Date;

public final class RewindWidget extends AppWidgetProvider {
    private static final String SHIFT="com.dispatches.rewindwidget.SHIFT";
    @Override public void onUpdate(Context c,AppWidgetManager mgr,int[] ids){for(int id:ids)update(c,mgr,id);}
    @Override public void onReceive(Context c,Intent i){
        if(SHIFT.equals(i.getAction())){
            int id=i.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID,-1);
            AppWidgetManager mgr=AppWidgetManager.getInstance(c);
            if(id<0||mgr.getAppWidgetInfo(id)==null||!new ComponentName(c,RewindWidget.class).equals(mgr.getAppWidgetInfo(id).provider))return;
            int shift=i.getIntExtra("shift",0);if(shift!=1&&shift!=-1)return;
            int page=WidgetStore.prefs(c).getInt("page_"+id,0);
            WidgetStore.prefs(c).edit().putInt("page_"+id,WidgetPages.next(page,shift)).apply();
            update(c,mgr,id);
        }else super.onReceive(c,i);
    }
    @Override public void onDeleted(Context c,int[] ids){for(int id:ids)WidgetStore.prefs(c).edit().remove("page_"+id).apply();}
    static void refresh(Context c){
        AppWidgetManager m=AppWidgetManager.getInstance(c);
        for(int id:m.getAppWidgetIds(new ComponentName(c,RewindWidget.class)))update(c,m,id);
    }
    static PendingIntent shift(Context c,int id,int direction){
        Intent i=new Intent(c,RewindWidget.class).setAction(SHIFT).setData(Uri.parse("rewindwidget://page/"+id+"/"+direction)).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID,id).putExtra("shift",direction);
        return PendingIntent.getBroadcast(c,0,i,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
    }
    static void update(Context c,AppWidgetManager m,int id){
        int page=WidgetPages.normalize(WidgetStore.prefs(c).getInt("page_"+id,0));
        WidgetStore.Snapshot s=WidgetStore.read(c);boolean show=WidgetStore.prefs(c).getBoolean("showTitles",false);
        RemoteViews v=new RemoteViews(c.getPackageName(),R.layout.widget);
        v.setTextViewText(R.id.widget_title,WidgetPages.TITLES[page]);v.setTextViewText(R.id.widget_dots,WidgetPages.dots(page));
        v.setTextViewText(R.id.widget_body,WidgetPages.body(page,s!=null,show,s==null?0:s.todos,s==null?0:s.events,s==null?0:s.school,s==null?"":s.schoolDate,s==null?java.util.Collections.emptyList():s.todoTitles,s==null?java.util.Collections.emptyList():s.eventTitles,WidgetStore.local(c)));
        v.setTextViewText(R.id.widget_status,s==null?"Manual snapshot • not synced":"Manual · "+DateFormat.getDateInstance(DateFormat.SHORT).format(new Date(s.created)));
        v.setOnClickPendingIntent(R.id.widget_previous,shift(c,id,-1));v.setOnClickPendingIntent(R.id.widget_next,shift(c,id,1));
        Intent launch=new Intent(c,SetupActivity.class).setData(Uri.parse("rewindwidget://open/"+id+"/"+page));
        v.setOnClickPendingIntent(R.id.widget_body,PendingIntent.getActivity(c,0,launch,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE));
        m.updateAppWidget(id,v);
    }
}
