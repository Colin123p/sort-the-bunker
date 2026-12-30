// Adresse der Bunker-Cloud und ihr öffentlicher Schlüssel. Der Schlüssel ist kein Geheimnis: Was jemand darf, prüft die Datenbank.
// Auf dem eigenen PC (localhost) läuft der lokale Testserver, außer mit ?cloud in der Adresse.
window.BUNKER = /(^|\.)localhost$|^127\./.test(location.hostname) && !/[?&]cloud/.test(location.search) ? { url: '', key: '' }
  : { url: 'https://lxoogddpudlorncjhgkk.supabase.co', key: 'sb_publishable_3H5ko0UoqkA8NywGbUeVnQ_F304wdyh' }
