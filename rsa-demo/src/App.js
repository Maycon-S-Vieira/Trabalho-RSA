import React, { useState } from 'react';
import { encryptTextToNumbers, decryptNumbersToText, modInverse, gcd } from './rsa';

export default function App() {
  // chave pública (E,N)
  const [E, setE] = useState('23');
  const [N, setN] = useState('187');

  // chave privada (D,N)
  const [D, setD] = useState('7');

  // geração de chaves a partir de P e Q
  const [P, setP] = useState('');
  const [Q, setQ] = useState('');

  // textos
  const [plain, setPlain] = useState('Olá RSA!');
  const [cipher, setCipher] = useState('');

  const [lastOutput, setLastOutput] = useState('');

  function handleEncrypt() {
    try {
      if (!E || !N) { alert('Informe E e N.'); return; }
      const numbers = encryptTextToNumbers(plain, E, N);
      setCipher(numbers);
      setLastOutput('Texto encriptado (números):');
    } catch (err) {
      alert('Erro ao encriptar: ' + err);
    }
  }

  function handleDecrypt() {
    try {
      if (!D || !N) { alert('Informe D e N.'); return; }
      if (!cipher) { alert('Informe o texto cifrado para desencriptar.'); return; }
      const plainText = decryptNumbersToText(cipher, D, N);
      setLastOutput('Texto desencriptado:');
      setPlain(plainText);
    } catch (err) {
      alert('Erro ao desencriptar: ' + err);
    }
  }

  function loadExample() {
    setE('23');
    setN('187');
    setD('7');
    setP('17');
    setQ('11');
    setPlain('HELLO RSA');
    setCipher('');
    setLastOutput('');
  }

  function generateKeys() {
    try {
      const p = BigInt(P);
      const q = BigInt(Q);
      if (p <= 1n || q <= 1n) { alert('P e Q devem ser primos > 1'); return; }
      const n = p * q;
      const z = (p - 1n) * (q - 1n);

      // escolher menor D que seja coprimo de Z
      let d = 2n;
      while (d < z) {
        if (gcd(d, z) === 1n) break;
        d++;
      }

      const e = modInverse(d, z);
      if (!e) { alert('Não foi possível achar inverso modular'); return; }

      setN(n.toString());
      setD(d.toString());
      setE(e.toString());
      setP(p.toString());
      setQ(q.toString());
      alert(`Chaves geradas!\nN=${n}\nD=${d}\nE=${e}`);
    } catch (err) {
      alert('Erro ao gerar chaves: ' + err);
    }
  }

  return (
    <div className="container">
      <h1>RSA Demo — Encriptar / Desencriptar (local)</h1>

      <section style={{marginBottom:16}}>
        <h2>Gerar chaves a partir de P e Q</h2>
        <div className="row">
          <div className="col">
            <input type="text" value={P} onChange={e => setP(e.target.value)} placeholder="P (primo)" />
          </div>
          <div className="col">
            <input type="text" value={Q} onChange={e => setQ(e.target.value)} placeholder="Q (primo)" />
          </div>
          <div>
            <button onClick={generateKeys}>Gerar Chaves</button>
          </div>
        </div>
      </section>

      <div style={{display:'flex', gap:12, marginBottom:12}}>
        <button onClick={loadExample} className="small">Carregar exemplo (P=17, Q=11)</button>
      </div>

      <section style={{marginBottom:16}}>
        <label>Chave Pública (E) e N</label>
        <div className="row">
          <div className="col">
            <input type="text" value={E} onChange={e => setE(e.target.value)} placeholder="E (ex: 23)"/>
          </div>
          <div className="col">
            <input type="text" value={N} onChange={e => setN(e.target.value)} placeholder="N (ex: 187)"/>
          </div>
        </div>

        <label style={{marginTop:8}}>Chave Privada (D)</label>
        <div className="row">
          <div className="col">
            <input type="text" value={D} onChange={e => setD(e.target.value)} placeholder="D (ex: 7)"/>
          </div>
        </div>
      </section>

      <section>
        <label>Texto original (a encriptar)</label>
        <textarea value={plain} onChange={e => setPlain(e.target.value)} placeholder="Digite o texto a encriptar"></textarea>
        <div style={{marginTop:8, display:'flex', gap:8}}>
          <button onClick={handleEncrypt}>Encriptar →</button>
          <button onClick={() => { setPlain(''); setCipher(''); setLastOutput(''); }} className="secondary">Limpar</button>
        </div>
      </section>

      <section style={{marginTop:18}}>
        <label>Texto cifrado (Base64)</label>
        <textarea value={cipher} onChange={e => setCipher(e.target.value)} placeholder="Resultado encriptado aparecerá aqui"></textarea>
        <div style={{marginTop:8, display:'flex', gap:8}}>
          <button onClick={handleDecrypt}>Desencriptar ←</button>
        </div>
      </section>

      <div style={{marginTop:16}}>
        <label>Última saída</label>
        <div className="output">
          {lastOutput ? lastOutput + '\n\n' : ''}{ lastOutput && (lastOutput.includes('encriptado') ? cipher : plain) }
        </div>
      </div>

      <div className="footer">
        Dica: Para testar, use P=17 Q=11 → N=187, Z=160, D=7, E=23.
      </div>
    </div>
  );
}
