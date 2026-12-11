import {calculate,example} from './catalog.mjs';
// Change one valid numeric field at a time. These are deterministic sensitivity
// checks, not forecasts or recommendations. Skip values that fail field or
// cross-field validation, are unchanged, or do not change the result.
const preferred={'annual-to-paycheck':'periods','salary-raise':'raise','net-pay-estimate':'deductions','gross-pay-target':'deductions','overtime-pay':'overtime','job-offer-comparison':'bPay','salary-to-hourly':'hours','hourly-to-annual':'rate','retirement-lump-growth':'b','retirement-annual-contributions':'b','retirement-withdrawal-scenario':'b','two-bracket-tax-scenario':'a','three-bracket-tax-scenario':'a'};
export function scenarios(t,raw=example(t),limit=2){
 const base=calculate(t.id,raw), rows=[];
 const fields=[...t.fields].sort((a,b)=>Number(b.key===preferred[t.id])-Number(a.key===preferred[t.id]));
 // Offer standard payroll frequencies before generic sensitivity values.
 if(t.id==='annual-to-paycheck'){
  const original=Number(raw.periods);
  for(const value of [24,26,12,52]){
   if(value===original)continue;
   const result=calculate(t.id,{...raw,periods:value});
   if(result===base)continue;
   rows.push({key:'periods',original,value,result,delta:result-base});
   if(rows.length>=limit)return rows;
  }
 }
 for(const f of fields){
  const original=Number(raw[f.key]);
  const delta=f.step===1?Math.max(1,Math.round(Math.abs(original)*.1)):Math.max(Math.abs(original)*.1,original===0?1:.000001);
  for(const factor of [-1,1,-5,5,-10,10]){
   let value=original+factor*delta;
   value=f.step===1?Math.round(value):Number(value.toPrecision(10));
   if(value<f.min||value>f.max||value===original||rows.some(r=>r.key===f.key&&r.value===value))continue;
   try{const result=calculate(t.id,{...raw,[f.key]:value});if(Math.abs(result-base)<=Math.max(1e-12,Math.abs(base)*1e-12))continue;
    rows.push({key:f.key,original,value,result,delta:result-base});if(rows.length>=limit)return rows;
   }catch{/* Invalid combinations are not proposed. */}
  }
 }
 return rows;
}
