/* Demo mode: a signed-in collector. The toys, collectors and prices are the sample data already bundled in index.html. */
window.BLA_SEED = function (read) {
  var s = { ts_signedIn: 'true', ts_onboarded: 'true', ts_age: '"18+"', ts_tour1: 'true', ts_tips: '["explore","scan","result","saved"]' };
  ['ts_lang', 'ts_cur', 'ts_theme'].forEach(function (k) { var v = read(k); if (v) s[k] = v; });
  return s;
};
