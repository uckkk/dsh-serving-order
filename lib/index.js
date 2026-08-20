import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "上菜顺序";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "serving_order",
    description: "上菜顺序：按参数返回家庭聚餐待客方案。",
    parameters: {"style":{"type":"string","description":"形式（中餐/西餐/火锅/烧烤/自助），默认中餐"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const style = a.style || "中餐";
  const rows = {
    "中餐": { order: ["凉菜先上（开胃）", "热菜按清淡→重口→硬菜", "鱼/大菜压轴前上", "汤", "主食", "水果甜品收尾"], tip: "热菜分批上（厨房有余力）" },
    "西餐": { order: ["前菜（沙拉/汤）", "主菜", "甜品", "咖啡/茶"], tip: "西餐一道道上，节奏慢" },
    "火锅": { order: ["先涮内脏（涮时短）", "肉卷", "丸类", "蔬菜最后"], tip: "荤素穿插，防腻" },
    "烧烤": { order: ["先烤易熟（蔬菜/肉串）", "大件（牛排/羊排）", "海鲜", "主食"], tip: "炉子温度起来再烤大件" },
    "自助": { order: ["咸→甜", "冷→热", "主食后甜品"], tip: "自助按口味轻重安排" },
  };
  const r = rows[style] || rows["中餐"];
  return { output: { style, order: r.order, tip: r.tip, note: "上菜原则：凉先热后、淡先浓后、硬菜居中、汤居中后、主食收尾。" } };
})(args),
  }));
}

export { apply, inject, name };
