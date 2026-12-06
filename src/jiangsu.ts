import type { Channel, Response } from "./types.js";
import { jsonHeaders, md5 } from "./utils.js";

export default class JiangSu {
  static readonly title = "江苏卫视";
  private static readonly _apiAuth = "https://api-auth-lizhi.jstv.com";
  private static readonly _url = "https://publish-lizhi.jstv.com/nav/8385";
  private static readonly _appSecret = "9dd4b0400f6e4d558f2b3497d734c2b4";
  private static readonly _appId = "3b93c452b851431c8b3a076789ab1e14";
  private static readonly _uuid = md5((Date.now() / 86400000).toString());

  private static n(e: number) {
    let b = [e&0xFF, (e>>8) & 0xFF, (e>>16) & 0xFF, (e>>24) & 0xFF];
    const F = (x: number) => ((15 - (x >> 4)) << 4) | (((x & 0x0F) + 1) & 0x0F);
    return (F(b[0]) << 24) | (F(b[1]) << 16) | (F(b[2]) << 8) | F(b[3]);
  }
  private static authUrl() {
    const tt = this.n(this.time());
    const sign = md5(`${this._appSecret}/JwtAuth/GetWebToken?AppID=${this._appId}appId${this._appId}platform${41}uuid${this._uuid}${this.time()}`);
    return `${this._apiAuth}/JwtAuth/GetWebToken?AppID=${this._appId}&TT=${tt}&Sign=${sign}`
  }
  private static time() {
    return Math.floor(Date.now() / 1000);
  }

  public static async fetchToken(): Promise<string | null> {
    // "hJZp4C306V7uvDGoiw4XJW7mS4QQMwNu"
    const response = await fetch(this.authUrl(), {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify({
        platform: 41,
        uuid: this._uuid,
        appId: this._appId,
      })
    });
    if (response.status === 200) {
      const json = (await response.json()) as Response<JiangSuToken>;
      return json.data.accessToken;
    }
    return null;
  }

  public static async fetchChannels(token: string): Promise<Channel[]|null> {
    const response = await fetch(this._url, { 
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
     });

    if (response.status === 200) {
      const json = (await response.json()) as Response<JiangSuChannel>;
      console.log(json.data.articles)
      return json.data.articles.map(item => ({
        id: item.channelId,
        logo: "",
        name: item.title,
        stream: this.streamUrl(item.extraJson.url),
        time: "",
        live: "",
      }));
    }
    return null;
  }
  private static streamUrl(url: string) {
    let time = (this.time() + 180).toString(16);
    let uri = new URL(url);
    let key = uri.pathname.split('/').pop()?.split('.')[0];
    console.log(key)
    let search = new URLSearchParams(uri.search);
    let secret = md5(`${'enxG6z6eEWFWKHeTFNQ8'}${key}${time}`);
    search.set('txSecret', secret)
    search.set('txTime', time);
    uri.search = search.toString();
    return uri.toString();
  }
}

interface JiangSuToken {
  accessToken: string;
  userId: String|null;
}

interface JiangSuChannel {
  articles: JiangSuChannelArticle[];
  [key: string]: any;
}
interface JiangSuChannelArticle {
  adParams: any;
  albumCount: string;
  allowComment: number;
  allowLike: number;
  appTitle: string;
  articleCategory: string;
  articleFrom: string;
  articleType: number;
  author: string;
  bannerImage: string;
  bgColor: string;
  bgImage: string;
  channelId: number;
  chargeType: number;
  columnImage: string;
  commentCount: number;
  contentTag: string;
  extraChannelId: number;
  extraId: string;
  extraJson: JiangSuChannelArticleExtraJson;
  favouriteCount: number;
  footer: string;
  globalId: string;
  haveVideo: number;
  hidePublishTime: number;
  href: string;
  isBuy: number;
  isEmployee: number;
  isFavourite: number;
  isMute: number;
  isPlayVideo: number;
  isTop: number;
  likeCount: number;
  listPublishTime: number;
  listVideoUrl: string;
  livebanner: string;
  orderIndex: number;
  price: string;
  priceLabel: string;
  publishTime: number;
  publisher: any;
  publisherId: string;
  recparams: any;
  reporterChannel: string;
  seekTime: number;
  setPosition: number;
  shareCount: number;
  showTime: number;
  showType: number;
  slideVideoUrl: string;
  speech: number;
  subArticleType: number;
  subGlobalId: any;
  subTitle: string;
  summary: string;
  tag: string;
  thumbnailsJson: string[];
  title: string;
  verticalImage: string;
  verticalImage2: string;
  viewCount: number;
}

interface JiangSuChannelArticleExtraJson {
  blockTime: any[];
  ePG: any[];
  encryptType: number;
  icon: string;
  imgUrl: string;
  name: string;
  nextPlay: string;
  playing: string;
  programEndTime: string;
  programStartTime: string;
  url: string;
}