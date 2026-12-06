import { createHash } from "node:crypto";
import type { Channel } from "./types.js";

export default class HeBei {
  static readonly title = "河北卫视";

  public static async fetchChannels(): Promise<Channel[]|null> {
    const url = new URL(
      "https://api.cmc.hebtv.com/scms/api/com/article/getArticleList?catalogId=32557&siteId=1",
    );
    const response = await fetch(url);
    if (response.status === 200) {
      const json = (await response.json()) as HeBeiRoot;
      return (json.returnData.news || []).map(item => ({
        id: parseInt(item.videoId),
        logo: "",
        name: item.title,
        stream: this._genUrl(
          item.liveVideo![0].formats![0].url!,
          item.appCustomParams!.movie!.liveUri!,
          item.appCustomParams!.movie!.liveKey!,
        ),
        time: item.addTime,
        live: item.liveUrl,
      }))
    }

    return null;
  }
  public static async fetchPrograms(id: number) {
    const url = new URL("https://api.cmc.hebrts.cn/spidercrms/api/live/liveShowSet/findNoPage");
    const data = JSON.stringify({
      day: "2026-12-04",
      dayEnd: "2026-12-04",
      sourceId: id.toString(),
      tenantId: "0d91d6cfb98f5b206ac1e752757fc5a9",
    });
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "tenantId": "0d91d6cfb98f5b206ac1e752757fc5a9",
    };
    const response = await fetch(url, { method: "POST", headers, body: data });
    if (response.status === 200) {
      const json = (await response.json());
      return json
    }
  }

  private static _genUrl(baseUrl: string, uri: string, key: string): string {
    const timestamp = Math.floor(Date.now() / 1000 + 7200);
    const secret = createHash("md5")
      .update(`${uri}${key}${timestamp}`, "utf8")
      .digest("hex");
    return `${baseUrl}?t=${timestamp}&k=${secret}`;
  }
}

interface HeBeiRoot {
  returnCode: string;
  returnData: HeBeiReturnData;
  returnDesc: string;
  state: number;
  success: boolean;
}

interface HeBeiReturnData {
  news?: HeBeiNewsItem[];
  page: string;
  pageSize: string;
  pages: string;
  total: string;
  banner: any[];
}

interface HeBeiNewsItem {
  praiseInfo?: HeBeiPraiseInfo;
  catalogInnerCode?: string;
  hitCount?: number;
  redirectUrl?: string;
  addTime?: string;
  classifyId?: unknown[];
  addUser?: string;
  publishDate?: string;
  specialRecommendArticleList?: unknown[];
  referType?: number;
  videoId: string;
  shortTitle?: string;
  type?: string;
  secondType?: string;
  shareCount?: number;
  modifyTime?: string;
  subTitle?: string;
  audioCount?: number;
  subscripInfo?: HeBeiSubscripInfo;
  liveUrl?: string;
  originalPublishDate?: string;
  logo?: string;
  id?: number;
  resuourceId?: number;
  keyword?: string;
  publishCatalogs?: string;
  advertisementFlag?: string;
  textFlag?: string;
  vrUrl?: unknown[];
  image?: unknown[];
  liveVideoCount?: number;
  virtualHitCount?: number;
  appCustomParams?: HeBeiAppCustomParams;
  author?: string;
  workflowUser?: string;
  commentCount?: number;
  commentFlag?: string;
  h5Url?: string;
  workFlowId?: number;
  liveAudio?: unknown[];
  poster?: string;
  status?: number;
  auditId?: number;
  specialArticleList?: unknown[];
  followCount?: number;
  praiseCount?: number;
  liveActivityCount?: number;
  description?: string;
  video?: unknown[];
  title?: string;
  favorCount?: number;
  liveVideo?: HeBeiLiveVideo[];
  adDownload?: string;
  videoCount?: number;
  duration?: number;
  catalogId?: number;
  isOpenVirtualHitCount?: string;
  refername?: string;
  ireporter?: string;
  workFlowStatus?: unknown;
  appCustomParams1?: HeBeiAppCustomParams;
  vrType?: string;
  favorTag?: string;
  introduction?: string;
  summary?: string;
  referTarget?: string;
  articleId?: number;
  isVideo?: number;
  label?: unknown[];
  authorId?: number;
  prop4?: unknown;
  url?: string;
  specialLogo?: string;
  linkType?: string;
}

interface HeBeiPraiseInfo {
  flag?: string;
  id?: string;
}

interface HeBeiSubscripInfo {
  flag?: string;
  id?: string;
}

interface HeBeiAppCustomParams {
  customStyle?: HeBeiCustomStyle;
  movie?: HeBeiMovie;
  keyPromotion?: string;
  use_new_publish_date?: string;
  submitForReview?: string;
}

interface HeBeiCustomStyle {
  imgPath?: string[];
  type?: string;
}

interface HeBeiMovie {
  keyPromotion?: string;
  articleDuration?: string;
  editorNote?: string;
  liveKey?: string;
  emergency?: string;
  liveID?: string;
  schedulePlatform_0?: string;
  shareThumbnail?: string;
  wordNumber?: number;
  shareTitle?: string;
  AppCustomParams?: string;
  articleCategory?: string;
  contactNumber?: string;
  shareUrl?: string;
  liveUri?: string;
  department?: string;
  favorTag?: string;
  articleCategoryOther?: string;
}

interface HeBeiLiveVideo {
  formats?: HeBeiFormat[];
  type?: string;
  poster?: string;
  liveSourceType?: string;
}

interface HeBeiFormat {
  streamSource?: number;
  liveStream?: string;
  title?: string;
  fileTypeId?: string;
  url?: string;
  liveSourceType?: string;
}
