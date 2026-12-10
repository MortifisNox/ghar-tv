// Channel list. Edit this file to add, remove or reorder channels.
// local: name shown on screen (Gujarati). name: English name, only for notes and logs.
// group: 1 = ભક્તિ, 2 = ગુજરાતી સમાચાર, 3 = હિન્દી સમાચાર (set by number range in index.html).
// num: number to press on the remote. stream: direct HLS link. backup: second HLS link (optional).
// yt: official YouTube channel ID, used as last resort when it is live (optional).
var CHANNELS = [
  // Devotional
  { num: 1,  name: "Sanskar",          local: "સંસ્કાર",          stream: "https://d2lk5u59tns74c.cloudfront.net/out/v1/bc57af15b4df4200af5fa4c1d6ab0a72/index.m3u8" },
  { num: 2,  name: "Satsang",          local: "સત્સંગ",           stream: "https://d2lk5u59tns74c.cloudfront.net/out/v1/e903e03c2b414ee0b74db68d7779ccad/index.m3u8" },
  { num: 3,  name: "Aastha",           local: "આસ્થા",            stream: "https://aasthaott.akamaized.net/110923/smil:aasthatv.smil/index.m3u8", backup: "https://cdn.pishow.tv/ott/live/1454/master.m3u8" },
  { num: 4,  name: "Aastha Gujarati",  local: "આસ્થા ગુજરાતી",     stream: "https://d2lk5u59tns74c.cloudfront.net/out/v1/f5846689505a485a8d4d4c424009c1b3/index.m3u8" },
  { num: 5,  name: "Sadhna",           local: "સાધના",            stream: "https://6n3yow8pl9ok-hls-live.5centscdn.com/sadhanalivetv/live.stream/playlist.m3u8" },
  { num: 6,  name: "Sadhna TV",        local: "સાધના ટીવી",        stream: "https://mumt05.tangotv.in/87NeALx2SADHNATV/index.m3u8" },
  { num: 7,  name: "Ishwar Bhakti",    local: "ઈશ્વર ભક્તિ",       stream: "https://mumt05.tangotv.in/87NeALx2ISHWARBHAKTI/index.m3u8", yt: "UCbys4fXDtetlVcj91CnceJg" },
  { num: 8,  name: "Lakshya TV",       local: "લક્ષ્ય ટીવી",        stream: "https://yuppnimrestreammum.akamaized.net/181224/smil:lakshyatv.smil/playlist.m3u8?hdnts=st=1735898689~exp=1835898688~acl=*~hmac=f5fe24724fe05481e3841f9eb5ab8efdee0a3dd83645ae9dcf45703f525bab7b", yt: "UCd-BZtmwRC7JDbkhGqpWYOg" },
  { num: 9,  name: "MH One Shraddha",  local: "શ્રદ્ધા",            stream: "https://fta.ektv.in/live/344/master.m3u8", yt: "UCziZy6xAlJWPzgIY4duxAeQ" },
  { num: 10, name: "DD Girnar",        local: "ડીડી ગિરનાર",       stream: "https://cdn.pishow.tv/ott/live/15/master.m3u8", backup: "https://fta.ektv.in/live/368/master.m3u8", yt: "UCneBFse451PgKgXJTDqikYA" },
  // Gujarati news
  { num: 11, name: "TV9 Gujarati",     local: "ટીવી9 ગુજરાતી",     stream: "https://amg01106-amg01106c6-amgplt0747.playout.now3.amagi.tv/amg01106c6/hls.m3u8", yt: "UCeJWZgSMlzqYEDytDnvzHnw" },
  { num: 12, name: "News18 Gujarati",  local: "ન્યૂઝ18 ગુજરાતી",    stream: "https://n18syndication.akamaized.net/bpk-tv/News18_Gujarati_NW18_MOB/output01/master.m3u8", yt: "UCqfX_f4rBbPhq_KESE4saCA" },
  { num: 13, name: "VTV Gujarati",     local: "વીટીવી ગુજરાતી",     stream: "https://d2lk5u59tns74c.cloudfront.net/out/v1/bbbd0954bad143e783c4bd3ab6ed05bc/index.m3u8" },
  { num: 14, name: "Sandesh News",     local: "સંદેશ ન્યૂઝ",        stream: "https://stream.ottlive.co.in/sandeshnews/index.m3u8", yt: "UCiAH2s_M6nPfGZk-PpfyPkg" },
  { num: 15, name: "Zee 24 Kalak",     local: "ઝી 24 કલાક",        stream: "https://vg-zeefta.akamaized.net/ptnr-yupptv/title-zee24kalak/v1/manifest/611d79b11b77e2f571934fd80ca1413453772ac7/497f7199-758d-495d-9d2f-a5489231c428/14b7c8ec-16da-47f2-8d7e-5bbaec67b3e2/3.m3u8", yt: "UCkNL_TQio--h85-14lUVY3A" },
  { num: 16, name: "ABP Asmita",       local: "એબીપી અસ્મિતા",      stream: "https://d2l4ar6y3mrs4k.cloudfront.net/live-streaming/asmita-livetv/master.m3u8", yt: "UC3C6_1ETXfE807LltDbKYxg" },
  { num: 17, name: "TV13 Gujarati",    local: "ટીવી13 ગુજરાતી",     stream: "https://live.wrencdn.in/wrencdn/hls/tv13_web/index.m3u8" },
  { num: 18, name: "CNBC Bajar",       local: "સીએનબીસી બજાર",     stream: "https://n18syndication.akamaized.net/bpk-tv/CNBC_Bazaar_NW18_MOB/output01/master.m3u8", yt: "UCuymYhTC78nLKDrA4z5FBSQ" },
  // Hindi news
  { num: 19, name: "Aaj Tak HD",       local: "આજ તક HD",           stream: "https://feeds.intoday.in/aajtak/api/aajtakhd/master.m3u8", yt: "UCt4t-jeY85JegMlZ-E5UWtA" },
  { num: 20, name: "Aaj Tak",          local: "આજ તક",              stream: "https://d1rc86nwwc9fag.cloudfront.net/vglive-sk-791258/master.m3u8", yt: "UCt4t-jeY85JegMlZ-E5UWtA" },
  { num: 21, name: "Zee News",         local: "ઝી ન્યૂઝ",             stream: "https://dknttpxmr0dwf.cloudfront.net/index_57.m3u8", yt: "UCIvaYmXn910QMdemBG3v1pQ" }
];
