import aliangPortrait from '../assets/characters/a-liang.png'
import chenPingAnPortrait from '../assets/characters/chen-ping-an.jpg'
import cuiDongShanPortrait from '../assets/characters/cui-dong-shan.jpg'
import guCanPortrait from '../assets/characters/gu-can.jpg'
import liErPortrait from '../assets/characters/li-er.jpg'
import liuXianYangPortrait from '../assets/characters/liu-xian-yang.jpg'
import linShouYiPortrait from '../assets/characters/lin-shou-yi.jpg'
import liXiShengPortrait from '../assets/characters/li-xi-sheng.jpg'
import ningYaoPortrait from '../assets/characters/ning-yao.png'
import qiJingChunPortrait from '../assets/characters/qi-jing-chun.png'
import ruanXiuPortrait from '../assets/characters/ruan-xiu.jpg'
import songJiXinPortrait from '../assets/characters/song-ji-xin.jpg'
import weiBoPortrait from '../assets/characters/wei-bo.png'

const characterMedia = {
  'a-liang': {
    portrait: aliangPortrait,
  },
  'chen-ping-an': {
    portrait: chenPingAnPortrait,
  },
  'cui-dong-shan': {
    portrait: cuiDongShanPortrait,
  },
  'gu-can': {
    portrait: guCanPortrait,
  },
  'li-er': {
    portrait: liErPortrait,
  },
  'liu-xian-yang': {
    portrait: liuXianYangPortrait,
  },
  'lin-shou-yi': {
    portrait: linShouYiPortrait,
  },
  'li-xi-sheng': {
    portrait: liXiShengPortrait,
  },
  'ning-yao': {
    portrait: ningYaoPortrait,
  },
  'qi-jing-chun': {
    portrait: qiJingChunPortrait,
  },
  'ruan-xiu': {
    portrait: ruanXiuPortrait,
  },
  'song-ji-xin': {
    portrait: songJiXinPortrait,
  },
  'wei-bo': {
    portrait: weiBoPortrait,
  },
}

export function getCharacterMedia(slug) {
  return characterMedia[slug] ?? null
}
