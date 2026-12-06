
import { createHash } from "node:crypto";
import type { Channel, Program } from "./types.js";

export default class HeNan {
  static readonly title = "河南卫视";
  private static readonly _referer = "https://static.hntv.tv/";
  private static readonly _origin = "https://static.hntv.tv";
  private static readonly _ua =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36";

  static async fetchChannels(): Promise<Channel[]|null> {
    const timestamp = this._timestamp();
    const sign = createHash("sha256").update(`6ca114a836ac7d73${timestamp}`, "utf8").digest("hex");
    const url = new URL("https://pubmod.hntv.tv/program/getAuth/live/class/program/11/");
    const headers: Record<string, string> = {
      Referer: this._referer,
      Origin: this._origin,
      Sign: sign,
      Timestamp: timestamp,
      "User-Agent": this._ua,
    };
    const response = await fetch(url, { headers });

    if (response.status === 200) {
      const json = (await response.json()) as HeNanChannel[];
      return json.map(item => ({
        id: item.cid,
        logo: "",
        name: item.name,
        stream: item.streams[0],
        time: item.time,
        live: item.live,
      }));
    }
    return null;
  }

  public static async fetchPrograms(cid: number): Promise<Program[] | null> {
    const timestamp = this._timestamp();
    const sign = createHash("sha256").update(`6ca114a836ac7d73${timestamp}`, "utf8").digest("hex");
    const url = new URL(`https://pubmod.hntv.tv/program/getAuth/vod/originStream/program/${cid}/${timestamp}`);
    const headers: Record<string, string> = {
      Referer: this._referer,
      Origin: this._origin,
      Sign: sign,
      Timestamp: timestamp,
      "User-Agent": this._ua,
    };
    const response = await fetch(url, { headers });

    if (response.status === 200) {
      const json = (await response.json()) as HeNanProgram[];
      return json.map(item => ({
            id: item.cid,
            logo: "",
            name: item.name,
            stream: item.streams[0],
            time: item.time,
            live: item.live,
      }));
    }
    return null;
  }

  private static _timestamp(): string {
    return Math.floor(Date.now() / 1000).toString();
  }
}

interface HeNanChannel {
    FM: string;
    article_id: string;
    cid: number;
    compere_str: string;
    description: string;
    hotline: string;
    image: string;
    interact: string;
    isprograms: number;
    live: string;
    logo: string;
    name: string;
    streams: string[];
    time: string;
    update_id: number;
    video_streams: string[];
}

interface HeNanProgram {
    cid: number;
    description: string;
    hotline: string;
    image: string;
    isprograms: number;
    live: string;
    name: string;
    programs: HeNanProgramItem[];
    streams: string[];
    time: string;
    update_id: number;
    video_streams: string[];
}

interface HeNanProgramItem {
    beginTime: string;
    downloadUrl?: string[];
    endTime: string;
    playUrl?: string[];
    signa: string;
    title: string;
}
