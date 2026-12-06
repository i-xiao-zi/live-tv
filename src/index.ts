import HeBei from "./hebei.js";
import HeNan from "./henan.js";
import JiangSu from "./jiangsu.js";

export { HeBei, HeNan, JiangSu };

export default async function() {
  const jiangsuToken = await JiangSu.fetchToken();
  return [
    {
      title: HeNan.title,
      channels: await HeNan.fetchChannels(),
    }, {
      title: HeBei.title,
      channels: await HeBei.fetchChannels(),
    }, {
      title: JiangSu.title,
      channels: await JiangSu.fetchChannels(jiangsuToken!),
    }
  ]
}