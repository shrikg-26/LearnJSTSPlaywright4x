let responseTime = 850;  // ms
let sla = 1000;          // ms
let slaStatus = responseTime <= sla ? "Within SLA ✅" : "SLA breached ❌";
//with Template Literal
console.log(`Response: ${responseTime} ms —> ${slaStatus}`);
//old model
console.log("Response: " + responseTime + " ms —> " + slaStatus);

// Template Literal
console.log(`What is the SLA time ? ->  ${sla} ms`);