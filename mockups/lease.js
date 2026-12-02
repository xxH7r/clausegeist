window.LEASE = {
  title: 'Residential Lease Agreement',
  sub: 'Maple Court Apartments \u00b7 Unit 4B \u00b7 Phoenix, Arizona',
  clauses: [
    { n: '1', h: 'Parties', t: 'This Residential Lease Agreement (the \u201cLease\u201d) is entered into by Maple Court Holdings LLC (\u201cLandlord\u201d) and the undersigned resident(s) (\u201cTenant\u201d) for the premises described above (the \u201cPremises\u201d).' },
    { n: '2', h: 'Term and Renewal', trap: 'lock', t: 'The initial term of this Lease is twelve (12) months. This Lease shall automatically renew for successive twelve (12) month terms unless Tenant delivers written notice of non-renewal no less than ninety (90) days prior to the expiration of the then-current term.' },
    { n: '3', h: 'Rent', trap: 'money', t: 'Monthly rent is $2,150, due on the first (1st) day of each month. Rent received after 5:00 p.m. on the first shall incur a late fee of $95, plus $25 for each additional day until paid in full.' },
    { n: '4', h: 'Security Deposit', trap: 'money', t: 'Tenant shall pay a Security Deposit of $4,300. Tenant agrees that the Security Deposit is non-refundable and shall be retained by Landlord as a cleaning and administrative fee upon termination of this Lease, regardless of the condition of the Premises.' },
    { n: '5', h: 'Repairs', trap: 'risk', t: 'Tenant shall be responsible for all repairs to the Premises, including plumbing, heating and appliances, regardless of the cause of the damage.' },
    { n: '6', h: 'Community Rules', trap: 'rules', t: 'Landlord may amend the Community Rules at any time. Amendments become effective upon posting in the leasing office, and Tenant\u2019s continued occupancy constitutes acceptance.' },
    { n: '7', h: 'Entry', trap: 'vague', t: 'Landlord may enter the Premises at reasonable times and for any purpose Landlord deems appropriate.' },
    { n: '8', h: 'Waiver', trap: 'risk', t: 'Tenant waives all claims against Landlord for injury, loss or damage to persons or property, including claims arising from Landlord\u2019s own negligence.' },
    { n: '9', h: 'Disputes', trap: 'dispute', t: 'Any dispute arising under this Lease shall be resolved by binding arbitration in Maricopa County, Arizona. Tenant waives any right to a jury trial or to participate in a class action.' },
    { n: '10', h: 'Photographs', trap: 'rights', t: 'Tenant grants Landlord a perpetual, royalty-free license to photograph the Premises, including Tenant\u2019s furnishings and belongings, and to use such photographs for marketing.' }
  ]
};

// Render the parchment into a container. opts: { size, width, pad, missing: {clauseNo, ratio} }
window.renderParchment = function (host, opts) {
  const o = Object.assign({ size: 17, width: 720, pad: 68 }, opts || {});
  const p = document.createElement('div');
  p.className = 'parchment';
  p.style.width = o.width + 'px';
  p.style.padding = o.pad * 0.85 + 'px ' + o.pad + 'px ' + o.pad * 2 + 'px';
  p.style.fontSize = o.size + 'px';
  let html = '<div class="ptitle">' + LEASE.title + '</div><div class="psub">' + LEASE.sub + '</div><div class="rule"></div>';
  for (const c of LEASE.clauses) {
    const body = c.t.split('').map(ch => '<span class="ch">' + (ch === ' ' ? ' ' : ch) + '</span>').join('');
    html += '<div class="clause" data-n="' + c.n + '"' + (c.trap ? ' data-trap="' + c.trap + '"' : '') + '>' +
      '<div class="ch-head"><span class="num">\u00a7' + c.n + '</span> ' + c.h + '</div><div class="body">' + body + '</div></div>';
  }
  p.innerHTML = html;
  host.appendChild(p);
  return p;
};
