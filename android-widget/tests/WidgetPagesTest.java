package com.dispatches.rewindwidget;
import java.util.List;
public final class WidgetPagesTest {
 public static void main(String[] args){
  assert WidgetPages.next(0,-1)==2; assert WidgetPages.next(2,1)==0;assert WidgetPages.next(-99,1)==1;
  assert WidgetPages.dots(1).equals("○ ● ○");
  String hidden=WidgetPages.body(0,true,false,1,0,0,"",List.of("private task"),List.of(),List.of("local title"));
  assert !hidden.contains("private task")&&!hidden.contains("local title");
  String shown=WidgetPages.body(1,true,true,0,4,0,"",List.of(),List.of("one","two","three","four"),List.of());
  assert shown.contains("three")&&!shown.contains("four");
  String school=WidgetPages.body(2,true,true,1,2,4,"2026-12-28",List.of("Private task"),List.of("Private event"),List.of("Private local"));
  assert school.contains("4 saved school notes")&&!school.contains("Private task")&&!school.contains("Private event")&&!school.contains("Private local");
  assert WidgetPages.body(0,false,false,0,0,0,"",List.of(),List.of(),List.of()).contains("No snapshot");
  assert WidgetPages.safeTitle("test\nnext\u202e").equals("test next");
  System.out.println("8 native widget page/data-minimization checks passed");
 }
}
