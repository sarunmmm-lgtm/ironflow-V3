import type { BodyPart,Exercise } from "@/types/workout";
const chest="https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=900&q=90";const back="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=90";const gym="https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?auto=format&fit=crop&w=900&q=90";const shoulder="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=900&q=90";const legs="https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=900&q=90";const core="https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=900&q=90";
export const bodyParts:BodyPart[]=["Chest","Back","Shoulders","Arms","Legs","Core"];
export const exercises:Exercise[]=[
{id:"bench-press",name:"Bench Press",bodyPart:"Chest",muscles:["หน้าอก","ไหล่","หลังแขน"],reps:"8-10",sets:4,kg:60,work:35,rest:25,image:chest,cue:"ลดบาร์ลงมาระดับอก แล้วดันขึ้นแบบคุมจังหวะ"},
{id:"push-up",name:"Push Up",bodyPart:"Chest",muscles:["หน้าอก","ไหล่","หลังแขน"],reps:"12-15",sets:3,kg:0,work:35,rest:20,image:chest,cue:"เก็บลำตัวตรง ศอกเฉียงประมาณ 45 องศา"},
{id:"cable-fly",name:"Cable Fly",bodyPart:"Chest",muscles:["หน้าอก","ไหล่หน้า"],reps:"12-15",sets:3,kg:30,work:35,rest:20,image:chest,cue:"บีบหน้าอกเข้าหากัน คุมช่วงกลับช้า ๆ"},
{id:"lat-pulldown",name:"Lat Pulldown",bodyPart:"Back",muscles:["ปีกหลัง","หน้าแขน","สะบัก"],reps:"10-12",sets:4,kg:45,work:40,rest:25,image:gym,cue:"ดึงศอกลงข้างลำตัว ไม่โยกตัวแรง"},
{id:"dumbbell-row",name:"Dumbbell Row",bodyPart:"Back",muscles:["หลังกลาง","ปีกหลัง","หน้าแขน"],reps:"10-12",sets:4,kg:24,work:35,rest:20,image:back,cue:"หลังตรง ดึงศอกไปด้านหลัง"},
{id:"barbell-row",name:"Barbell Row",bodyPart:"Back",muscles:["หลังกลาง","ปีกหลัง"],reps:"8-10",sets:4,kg:50,work:40,rest:25,image:back,cue:"ดึงบาร์เข้าหาลำตัว บีบสะบัก"},
{id:"shoulder-press",name:"Shoulder Press",bodyPart:"Shoulders",muscles:["ไหล่","หลังแขน","แกนกลาง"],reps:"8-10",sets:4,kg:32,work:35,rest:20,image:shoulder,cue:"เกร็งแกนกลาง ไม่แอ่นหลังตอนดันขึ้น"},
{id:"lateral-raise",name:"Lateral Raise",bodyPart:"Shoulders",muscles:["ไหล่ข้าง"],reps:"12-15",sets:3,kg:8,work:30,rest:20,image:shoulder,cue:"ยกแขนออกด้านข้าง คุมไม่เหวี่ยง"},
{id:"bicep-curl",name:"Bicep Curl",bodyPart:"Arms",muscles:["หน้าแขน","ปลายแขน"],reps:"10-12",sets:3,kg:18,work:30,rest:20,image:shoulder,cue:"ล็อกศอกไว้ข้างลำตัว ไม่เหวี่ยงตัว"},
{id:"tricep-pushdown",name:"Tricep Pushdown",bodyPart:"Arms",muscles:["หลังแขน"],reps:"10-12",sets:3,kg:25,work:30,rest:20,image:gym,cue:"กดลงจนศอกเกือบเหยียดสุด"},
{id:"squat",name:"Squat",bodyPart:"Legs",muscles:["ต้นขา","ก้น","แกนกลาง"],reps:"8-10",sets:4,kg:60,work:40,rest:30,image:legs,cue:"เข่าไปตามปลายเท้า หลังตรง"},
{id:"romanian-deadlift",name:"Romanian Deadlift",bodyPart:"Legs",muscles:["หลังขา","ก้น","หลังล่าง"],reps:"8-10",sets:4,kg:60,work:40,rest:30,image:legs,cue:"ดันสะโพกไปด้านหลัง หลังตรง"},
{id:"leg-press",name:"Leg Press",bodyPart:"Legs",muscles:["ต้นขา","ก้น"],reps:"10-12",sets:4,kg:120,work:40,rest:30,image:legs,cue:"ไม่ล็อกเข่าสุด คุมช่วงลง"},
{id:"plank",name:"Plank",bodyPart:"Core",muscles:["หน้าท้อง","แกนกลาง"],reps:"30-60s",sets:3,kg:0,work:45,rest:20,image:core,cue:"เก็บลำตัวตรง ไม่แอ่นหลัง"},
{id:"crunch",name:"Crunch",bodyPart:"Core",muscles:["หน้าท้อง"],reps:"15-20",sets:3,kg:0,work:35,rest:20,image:core,cue:"ยกไหล่ขึ้น บีบหน้าท้อง"},
{id:"leg-raise",name:"Leg Raise",bodyPart:"Core",muscles:["ท้องล่าง","แกนกลาง"],reps:"12-15",sets:3,kg:0,work:35,rest:20,image:core,cue:"คุมช่วงลง ไม่ให้หลังแอ่น"}];
export function getExercise(id:string){return exercises.find(e=>e.id===id)}export function getExercisesByIds(ids:string[]){return ids.map(getExercise).filter(Boolean) as Exercise[]}
