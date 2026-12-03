(() => {
const additions = {
'math1/quadratic/index.html': [
['二次関数平行移動 改変','係数や移動量を変えながら、二次関数のグラフの平行移動を確認できます。','gw4gcbnz'],
['定義域が変化するときの最大値・最小値','定義域を変え、二次関数のグラフと最大値・最小値の関係を確認できます。','mv3y43vp'],
['軸が変化するときの最大値・最小値①','軸の位置を変え、定義域内での最大値・最小値の変化を確認できます。','awesrh73'],
['軸が変化するときの最大値・最小値②','軸が移動するときのグラフと最大値・最小値を調べる、もう一つの教材です。','fxtxeqdj']],
'math1/geometry/index.html': [
['動点の三角比と合同','動点を動かし、θと180°−θの三角比や三角形の合同を確認できます。Zen Suzuki 様の作品を改変しています。','xvc7rwqh'],
['正弦定理','三角形と外接円の関係を動かして、正弦定理を確認する教材です。','cjhz3wus']],
'math2/exponential/index.html': [
['指数関数のグラフと底の変化','底を変えながら指数関数のグラフの変化を確認できます。jjx01 様「必修一P116指数函数」を改変しています。','vufbcwwt']]
};
for (const [key, items] of Object.entries(additions)) {
 const page = pages[key];
 const cards = items.filter(item => !page.html.includes('https://www.geogebra.org/m/' + item[2])).map(([title,detail,id]) => '<article class="resource"><div><span class="tag">学習ツール</span><h2>' + title + '</h2><p>' + detail + '</p></div><a class="open-button" href="https://www.geogebra.org/m/' + id + '" target="_blank" rel="noopener">教材を開く</a></article>').join('');
 page.html = page.html.replace('</div></div>\n</main>', cards + '</div></div>\n</main>');
}
showPage();
})();
