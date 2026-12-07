/* ---------- Learn: money basics in short reads, and ideas for investing. UK rules, checked December 2026. ---------- */
const LEARN_ORDER=[['Track it','Know what comes in and goes out. You’re doing that here.'],['Save £1,000','A starter safety net.'],['Clear expensive debt','Overdrafts and credit cards first.'],
  ['Save three months of bills','Your full safety net.'],['Get your pension match','Free money from your employer.'],['Invest for the long run','A global index fund in a stocks and shares ISA.']];
const LESSONS=[
  {t:'Where your money goes',s:'A simple way to split your pay',p:['Split what comes in three ways: 50% on needs, 30% on wants, 20% on savings and paying off debt.','Needs are rent, bills, food and fuel. Wants are takeaways, nights out and games.','Can’t do 20% yet? Start with 5%. The habit matters more than the amount.','Pay yourself first. Move your savings on pay day, before you spend anything.']},
  {t:'A safety net',s:'Why £1,000 in the bank changes things',p:['An emergency fund stops one bad week turning into debt.','Start with £1,000. Then build it up to three months of bills.','Keep it in an easy-access savings account, away from your spending money.','Money in a UK bank is protected up to £120,000 per person, per bank, by the FSCS.']},
  {t:'Clear expensive debt',s:'Overdrafts and cards cost the most',p:['Big banks charge about 40% a year on overdrafts. Credit cards are often 25 to 35%.','Paying off a 40% debt is like earning 40% back. No savings account or investment reliably beats that.','Pay the minimum on everything, then put every spare pound on the highest rate.','Need a quick win to keep going? Clear the smallest one first instead.']},
  {t:'Compound interest',s:'How small amounts grow',p:['Your money earns interest, then that interest earns interest too.','£100 a month for 10 years is £12,000 put in.','If it grows 5% a year, you’d have about £15,500.','Leave it 30 years and it’s about £83,000, from £36,000 put in. Starting early is the trick.','Investments can fall as well as rise, so 5% is an example, not a promise.']},
  {t:'ISAs',s:'Save or invest with no tax',p:['An ISA is an account where you pay no tax on the interest or growth.','You can put in up to £20,000 each tax year. The tax year starts on 6 April.','A cash ISA is safe and earns interest. A stocks and shares ISA is invested, so it goes up and down. It suits 5 years or more.','The planned cut to £12,000 for cash ISAs was scrapped in the October 2026 Budget, so it stays at £20,000.','Lifetime ISA: if you’re 18 to 39, put in up to £4,000 a year and the government adds 25%. It’s for a first home or for after 60. Take it out for anything else and you lose 25%.']},
  {t:'Index funds',s:'The simple way to invest',p:['An index fund buys a small slice of hundreds or thousands of companies at once.','A global one spreads your money across the world, so one company going bust barely matters.','Look for low fees. Under 0.3% a year is good.','Put in the same amount every month and leave it 5 years or more. Don’t sell when it drops.']},
  {t:'Pensions',s:'Free money from your employer',p:['If you’re 22 or over and earn £10,000 a year or more, your employer has to put you in a pension.','Under 22? You can ask to join. If you earn over £6,240 a year, your employer still has to pay in.','The minimum is 8% of your pay between £6,240 and £50,270, and at least 3% of it comes from your employer.','The government tops up what you pay in through tax relief. Opting out means turning down free money.','Self-employed? You can open your own pension and still get the top-up.']},
  {t:'Credit score',s:'What lenders look at',p:['Lenders check it before a phone contract, car finance or a mortgage.','Pay everything on time, even if it’s just the minimum. Missed payments hurt the most.','Use less than 30% of your card limit, and stay inside your overdraft limit.','Get on the electoral roll, and don’t apply for lots of credit at once.','You can see your credit report free from Experian, Equifax and TransUnion.']},
  {t:'Self-employed tax',s:'What to set aside, and when it’s due',p:['Your first £12,570 of income each year is tax-free. That includes wages from a job.','Above that you pay 20% income tax. Self-employed profit over £12,570 also pays 6% National Insurance.','Set aside 25 to 30% of every self-employed payment, so the bill never catches you out.','Earn under £1,000 a year from it? You don’t need to tell HMRC.','File your tax return online by 31 January, for the tax year that ended the April before.','From April 2027, if you earn over £30,000 a year from self-employment, you send updates every quarter with Making Tax Digital software. Over £20,000 from April 2028.','Keep receipts. Costs for the work, like tools and kit, lower your bill.']},
  {t:'Spot a scam',s:'Five warning signs',p:['Your bank will never ask you to move money to a “safe account”.','Guaranteed big returns, pressure to act now, or a “mentor” online selling trading tips? Walk away.','Check any firm on the FCA register before you hand over money.','Crypto is mostly unregulated. If it goes wrong, there’s usually no protection.','Not sure? Hang up and call your bank on the number on your card.']}
];
/* risk: 1 very low to 5 very high, 0 depends, 6 low to medium */
const IDEAS=[
  {t:'Easy-access savings',r:1,s:'For your safety net. Take money out any time. Top accounts paid over 4% in late 2026.'},
  {t:'Cash ISA',r:1,s:'Like savings, but tax-free. Up to £20,000 a year.'},
  {t:'Lifetime ISA',r:6,s:'Saving for a first home? The government adds 25% on up to £4,000 a year. Cash or invested.'},
  {t:'Workplace pension',r:3,s:'Your employer pays in and tax relief tops it up. Locked away until your late 50s.'},
  {t:'Global index fund',r:3,s:'Inside a stocks and shares ISA. It will drop sometimes, so think 5 years or more.'},
  {t:'Single company shares',r:4,s:'Can grow fast or fall to nothing. Keep it to a small slice.'},
  {t:'Crypto',r:5,s:'Big swings and little protection. Only money you can afford to lose.'},
  {t:'Your own skills',r:0,s:'A course, kit or a side business can pay back more than anything, but nothing’s guaranteed.'}
];
const RISK=['Depends','Very low risk','Low risk','Medium risk','High risk','Very high risk','Low to medium'];
const RISKC=['var(--gray)','var(--green)','var(--green)','var(--orange)','var(--red)','var(--red)','var(--green)'];
PAGES.push({re:/^money\/learn$/,title:()=>'Money basics',parent:'money',render:()=>
  '<div class="phead" style="--c:var(--money)"><span class="lbl">Learn</span><h1>Money basics</h1><p>Short reads, two minutes each. Tap one to read it.</p></div>'+
  sec('Do it in this order','<div class="card list lorder">'+LEARN_ORDER.map((x,i)=>'<div class="row"><span class="idx" style="--c:var(--money)">'+(i+1)+'</span><span class="rt"><b>'+esc(x[0])+'</b><small>'+esc(x[1])+'</small></span></div>').join('')+'</div>')+
  sec('Reads','<div class="card list">'+LESSONS.map((x,i)=>'<button class="row" type="button" data-act="lesson" data-i="'+i+'"><span class="rt"><b>'+esc(x.t)+'</b><small>'+esc(x.s)+'</small></span>'+IC.chev+'</button>').join('')+'</div>')+
  sec('Ideas for investing','<div class="card list ideas">'+IDEAS.map(x=>'<div class="row"><span class="rt"><b>'+esc(x.t)+'</b><small>'+esc(x.s)+'</small></span><span class="tag" style="--c:'+RISKC[x.r]+'">'+RISK[x.r]+'</span></div>').join('')+'</div>'+
    '<p class="foot">Safe money first, then invest what you won’t need for 5 years. General information, not financial advice. For free, impartial help, try MoneyHelper.</p>')
});
function lessonBody(i){
  const x=LESSONS[i],nx=LESSONS[i+1];
  return '<div class="lesson">'+x.p.map(p=>'<p>'+esc(p)+'</p>').join('')+'</div>'+
    (nx?'<button class="btn tinted" type="button" data-act="lesson" data-i="'+(i+1)+'">Next: '+esc(nx.t)+'</button>':'<p class="foot">That’s all of them. General information, not financial advice.</p>');
}
ACTS.lesson=el=>{
  const i=Math.max(0,Math.min(LESSONS.length-1,Number(el.dataset.i)||0));
  if(sheetOpen()&&el.closest&&el.closest('#sheet')){vt(()=>{$('#sheet-t').textContent=LESSONS[i].t;$('#sheet-b').innerHTML=lessonBody(i);$('#sheet-b').scrollTop=0;},'fade');return;}
  openSheet({title:LESSONS[i].t,done:true,body:lessonBody(i)},el);
};
