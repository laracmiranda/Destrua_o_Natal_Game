// Sorteia no começo da partida todos os momentos em que a Lara acorda
import { RULES } from '../constants.js';

export function createOwnerSchedule() {
  const { checks, firstCheck, lastCheckEnd, warn, lookMin, lookMax, rest } = RULES;

  // Sorteia quanto tempo dura cada olhada.
  const looks = Array.from({ length: checks }, () => lookMin + Math.random() * (lookMax - lookMin));

  // Soma o tempo ocupado e descobre quanto sobra livre na partida.
  const busy = looks.reduce((sum, look) => sum + warn + look + rest, 0);
  const free = lastCheckEnd - firstCheck - busy;

  // Espalha as olhadas nesse tempo livre, em ordem.
  const offsets = looks.map(() => Math.random() * free).sort((a, b) => a - b);

  // Cada olhada empurra as próximas, para nunca acontecerem juntas.
  let pushed = firstCheck;
  return looks.map((look, i) => {
    const at = pushed + offsets[i];
    pushed += warn + look + rest;
    return { at, look };
  });
}