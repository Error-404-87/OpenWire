package com.dispatches.rewindwidget;

import java.util.List;

final class WidgetPages {
    static final String[] TITLES={"TO-DO & NOTES","FUN CALENDAR","SCHOOL NOTES"};
    static int normalize(int page){return Math.floorMod(page,TITLES.length);}
    static int next(int page,int shift){return normalize(normalize(page)+Integer.signum(shift));}
    static String dots(int page){return new String[]{"● ○ ○","○ ● ○","○ ○ ●"}[normalize(page)];}
    static String safeTitle(String input){
        if(input==null)return "";
        return input.replaceAll("[\\p{Cc}\\p{Cf}\\r\\n]+"," ").trim().replaceAll("\\s+"," ");
    }
    static String body(int page,boolean imported,boolean showTitles,
        int todoCount,int eventCount,int schoolCount,String schoolDate,List<String> todos,List<String> events,List<String> local){
        page=normalize(page);
        if(page==2){
            if(!imported)return "No school snapshot. Open your private hub.";
            return (schoolDate.isEmpty()?"Latest saved briefing":"Briefing "+schoolDate)+"\n"+schoolCount+" saved school "+(schoolCount==1?"note":"notes")+"\nOpen private hub to review. Student details are hidden.";
        }
        int count=page==0?todoCount:eventCount;
        StringBuilder body=new StringBuilder();
        if(!imported) body.append("No snapshot imported.");
        else body.append(count).append(page==0?" open items":" upcoming outings");
        if(page==0&&!local.isEmpty()) body.append(" · ").append(local.size()).append(" local notes");
        if(showTitles){
            int shown=0;
            List<String> rows=page==0?todos:events;
            for(String row:rows){if(shown==3)break;String s=safeTitle(row);if(!s.isEmpty()){body.append("\n• ").append(s);shown++;}}
            if(page==0)for(String row:local){if(shown==3)break;String s=safeTitle(row);if(!s.isEmpty()){body.append("\n• ").append(s).append(" (local)");shown++;}}
        } else body.append("\nTitles hidden. Tap to open.");
        return body.toString();
    }
}
