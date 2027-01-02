// Click records in each synthetic campaign use anonymous recipient numbers.
export const samples={
 newsletter:{name:'النشرة المدرسية',delivered:40,clicks:[1,4,7,7,12,16,24,24,30,36]},
 workshop:{name:'دعوة الورشة',delivered:20,clicks:[2,2,5,6,9,17]}
};
export function report(sample){
 const people=new Set(sample.clicks).size;
 return {delivered:sample.delivered,events:sample.clicks.length,people,rate:sample.delivered?100*people/sample.delivered:0};
}
