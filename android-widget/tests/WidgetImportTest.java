package com.dispatches.rewindwidget;
import java.time.Instant;
public final class WidgetImportTest {
 static String data(){return "{\"schema\":\"dot-rewind-widget/v1\",\"createdAt\":\""+Instant.now()+"\",\"todoCount\":1,\"eventCount\":2,\"schoolCount\":0,\"schoolDate\":\"2026-12-28\",\"todoTitles\":[\"Fixture task\"],\"eventTitles\":[\"Fixture outing\"]}";}
 static void rejects(String raw){try{WidgetStore.parse(raw);throw new AssertionError("Malformed snapshot accepted");}catch(Exception expected){}}
 public static void main(String[] args)throws Exception{
  WidgetStore.Snapshot s=WidgetStore.parse(data());
  assert s.todos==1&&s.events==2&&s.school==0&&s.schoolDate.equals("2026-12-28");
  assert s.todoTitles.equals(java.util.Collections.singletonList("Fixture task"));
  String counts=data().replace(",\"todoTitles\":[\"Fixture task\"],\"eventTitles\":[\"Fixture outing\"]","");
  assert WidgetStore.parse(counts).todoTitles.isEmpty();
  rejects(data().replace("\"schoolCount\":0","\"schoolCount\":0,\"schoolText\":\"secret\""));
  rejects(data().replace("\"todoCount\":1","\"todoCount\":-1"));rejects(data().replace("\"eventCount\":2","\"eventCount\":0"));
  rejects(data().replace("\"schoolCount\":0","\"schoolCount\":0,\"token\":\"secret\""));rejects("https://example.org/reminders");
  assert WidgetStore.safeHub("https://example.org/reminders?compact=1&widget=1").equals("https://example.org/reminders");
  assert WidgetStore.safeHub("https://example.org/reminders/").equals("https://example.org/reminders");
  assert WidgetStore.safeHub("https://user:password@example.org/reminders")==null;
  assert WidgetStore.safeHub("https://example.org/reminders?secret=anything")==null;
  assert WidgetStore.safeHub("http://example.org/reminders")==null;
  System.out.println("Native snapshot import verification: 13 checks passed (counts, titles, genuine zero, rejected sensitive fields, exact refresh URL)");
 }
}
