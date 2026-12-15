/* Registo de versões. Para lançar uma atualização: acrescenta uma entrada
   NO TOPO de APP_CHANGELOG (a primeira é a versão atual) e faz deploy. */
self.APP_CHANGELOG = [
  { version: '1.3.0', date: '2026-12-15', changes: [
    'Rastreio do trator com o GPS do telemóvel e trajeto no mapa (Leaflet)',
    'Trajetos guardados, retoma após fecho, exportação GPX e GeoJSON',
    'Registos de medição aparecem no mapa; mapa em cache para uso offline'
  ]},
  { version: '1.2.6', date: '2026-12-15', changes: [
    'QiLink: removido o botão GUARDAR NOME (o nome define-se ao emparelhar ou em qivolt.com/qilink)'
  ]},
  { version: '1.2.5', date: '2026-12-15', changes: [
    'QiLink: correção ao guardar o nome do dispositivo'
  ]},
  { version: '1.2.4', date: '2026-12-15', changes: [
    'QiLink: nome do dispositivo editável (em vez de "Chrome on Mac")'
  ]},
  { version: '1.2.3', date: '2026-12-15', changes: [
    'Atualizações mais fiáveis (sem cache do version.js; migração de instalações antigas)'
  ]},
  { version: '1.2.2', date: '2026-12-15', changes: [
    'QiLink: confirmação de entrega, lotes de registos e estados de ligação corretos'
  ]},
  { version: '1.2.1', date: '2026-12-15', changes: [
    'QiLink: ligação por relay cifrado quando não há ligação direta'
  ]},
  { version: '1.2.0', date: '2026-12-15', changes: [
    'QiLink: emparelhar dispositivos e sincronizar registos diretamente entre eles'
  ]},
  { version: '1.1.1', date: '2026-12-14', changes: [
    'Ícone próprio da app (pin GPS), distinto de outras apps'
  ]},
  { version: '1.1.0', date: '2026-12-14', changes: [
    'Aplicação instalável (ícones corrigidos)',
    'Aviso e atualização quando existe nova versão no servidor',
    'Registo de versões na aplicação'
  ]},
  { version: '1.0.0', date: '2026-01-01', changes: ['Versão inicial'] }
];
self.APP_VERSION = self.APP_CHANGELOG[0].version;
