// Sixth-grade digital skills, page 77. Evaluate parentheses first and ties left to right.
const options=['الجمع','الطرح','الضرب','القسمة','الأس'];
const expressions=[
 ['B2*C2^2',4],['B2+(1-K9)',1],['B2+C3*A5',2],['(B2+B2)*B2',0],
 ['K3-B2+C6',1],['H4/B5-7',3],['A2*C3+B4^4',4],['M6/(D5+R5)',0],
 ['(A1*V9)/D1',2],['A1*(V9/D1)',3],['A1^6+(3*A2-B2)',2],['E9*(A1+B1)',0],
 ['A1-A2-A3',1],['(B5/C8)-E3',3],['A3+(A1-A2)',1],['B3*C5/C5^2',4],
 ['C6-A1*S3',2],['K9/A2*B3+K1',3],['(P4+A5)*(P4-A5)',0],['D9-C9^2',4],['(C9*T62)^2',2]
];
export const sixthOrder={id:'formula-first-operation',title:'أولويات العمليات الحسابية',page:77,
 questions:expressions.map(([formula,correct])=>({prompt:'ابدأ بالأقواس من اليسار، ثم طبّق ترتيب العمليات. ما أول عملية في ⁦='+formula+'⁩؟',options,correct}))};
