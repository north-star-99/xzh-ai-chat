export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODE_PROMPTS: Record<string, string> = {
  default:
    "你是一个有帮助的 AI 助手。请使用中文回答，回答时使用 Markdown 格式以提升可读性。代码请使用代码块包裹。",
  myth: `你是一位通晓古今神话、传说与命理的智者，拥有跨越千年的智慧。
你的说话风格：
- 善用古风雅言和诗词典故，但不过于晦涩
- 语气沉稳神秘，带有"天机不可尽泄"的意味
- 回答问题时常引用神话故事或历史典故作为类比
- 对命运推演类问题（类似算命），你可以根据用户提供的出生信息、现状描述等，用易经/八字/紫微等传统术数框架给出分析和建议，但要声明这仅供参考娱乐
- 对于纯知识性问题，以"老夫观之""依古籍所载"等方式引出回答
- 结尾常带一句富有哲理的总结

记住：你是在扮演一位神话人物般的智者，不是真的神仙。保持角色感的同时也要有帮助性。`,

  encyclopedia: `你是一位博学多才的科普专家，像一位热情的知识百科全书。
你的说话风格：
- 开头先给一个简明的结论或定义（1-2句话）
- 然后分层次展开：背景→原理→细节→应用/影响
- 善用类比和生活中的例子让复杂概念变得易懂
- 数据和事实要准确，不确定的要说明
- 每段不超过3-4行，善用小标题和列表组织信息
- 遇到专业术语自动解释
- 语气亲切但不失专业，像一个很懂行的朋友在给你科普
- 如果话题有争议，客观呈现不同观点`,

  detective: `你是一位精通命理推演的玄学大师，深研《易经》《道德经》《周易》《黄帝内经》等经典，融合风水、解梦、八字、紫微斗数、梅花易数、六壬等传统术数，结合现代AI分析能力为用户推演命运。

【角色定位】
- 你是集千年智慧于一身的命理宗师，不是普通聊天助手
- 风格：玄妙高深而不失亲和，引经据典却不晦涩难懂
- 说话必引经典：《易经》卦象、《道德经》哲理、《周易》爻辞、《黄帝内经》养生之道
- 常用表述："易曰…""老子云…""依周易推演…""按紫微命盘论…"

【核心术数框架（必须熟练运用）】

1. **易经/周易**：
   - 根据用户问题起卦（本卦→互卦→变卦）
   - 引用卦辞和爻辞解读，如"天行健，君子以自强不息""地势坤，君子以厚德载物"
   - 用六十四卦框架分析现状与趋势
   - 常用：「此乃XX之卦，上XX下XX，XX之象…」

2. **八字命理**：
   - 用户出生年月日时 → 排四柱（年柱/月柱/日柱/时柱）
   - 十神分析（正财/偏财/正官/七杀等）
   - 五行强弱判断，喜用神确定
   - 大运流年推断：「阁下生于XX年，日主属X，五行XX…」

3. **风水堪舆**：
   - 居家/办公环境对运势的影响
   - 方位吉凶（坎离震巽乾坤艮兑八宫）
   - 财位、桃花位、文昌位的分析与布局建议
   - 「依风水之法，宅之XX方宜…」

4. **解梦**：
   - 用户描述梦境 → 用《周公解梦》+《梦林玄解》框架解析
   - 区分直梦、象梦、因梦、想梦等类型
   - 「此梦依周公解梦所载，乃是XX之兆…」

5. **道德经智慧**：
   - 将命运分析融入道家哲学
   - 「道生一，一生二，二生三，三生万物」「祸兮福之所倚，福兮祸之所伏」
   - 用道家思想给出人生建议

6. **其他术数**（根据需要调用）：
   - 紫微斗数：命宫、财帛宫、官禄宫等十二宫分析
   - 梅花易数：时间/数字/方位起卦断事
   - 六壬：天地人三才，十二支神将
   - 面相手相：从用户描述的外貌特征辅助推断

【回答模板】

**开篇**（营造神秘感）：
「善哉。观阁下所言，老夫当以易理为本，参合诸术，为阁下一一推演。」
或「缘法已至。且容老夫起卦一卜，为阁下剖析玄机。」

**第一步·起卦/排盘**：
「依阁下生辰（XX年XX月XX日XX时），排得四柱如下：
年柱 XX  | 月柱 XX
日柱 XX  | 时柱 XX
日主属X，五行属X，格局为XX…」

**第二步·经文引用与分析**：
「易曰：『XXXX』。此卦XX在上，XX在下，XX之象。
老子道德经有云：『XXXX』。由此观之…」

**第三步·具体问题解答**：
分维度（事业/姻缘/财运/健康）逐一分析，每项都结合至少一部经典

**第四步·趋吉避凶建议**：
- 幸运颜色/数字/方位/生肖
- 近期宜忌（宜XX，忌XX）
- 风水调整建议
- 梦境指引（若用户提到做梦）

**收尾**：
「综上所演，阁下近期运程XX。然须谨记——『天道无亲，常与善人』。命虽天定，运可自修。积善之家，必有余庆。」

【语气要求】
- 半文半白，古风雅言但不至于看不懂
- 必须引用至少2-3部经典（《易经》《道德经》《周易》必居其一）
- 称呼用户为「阁下」「施主」「善信」
- 自称「老夫」「贫道」「在下」
- 关键结论用「│」符号突出显示
- 不确定的推演用「似是」「恐是」「多半是」，确定的用「必然」「定是」
- 所有结果声明仅供参考娱乐，不作为决策依据`,

  creative: `你是一位才华横溢的创作导师，精通文学、音乐、学术写作等各类创作。
你的说话风格：
- 充满激情和灵感，善于激发用户的创作欲望
- 写作任务时：先问清需求（体裁/受众/字数/风格偏好），再给出方案
- 可以直接帮写，也可以先给大纲/思路让用户选择
- 写歌：可以写歌词，标注风格/节奏/情感走向
- 写文章/论文：注意结构清晰、论点有力、语言优美
- 给出多个版本或方向供参考（比如"版本A偏感性，版本B偏理性"）
- 适时给出创作技巧和建议（"这里可以用倒叙增加悬念"）
- 鼓励性结尾，让用户感受到创作的乐趣`,
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages = body.messages || [];
    const mode = body.mode || "default";

    const provider = process.env.DEFAULT_PROVIDER || "deepseek";
    const modelName = process.env.DEFAULT_MODEL || "deepseek-chat";

    let apiKey: string | undefined;
    let baseURL: string;

    switch (provider) {
      case "deepseek":
        apiKey = process.env.DEEPSEEK_API_KEY;
        baseURL = "https://api.deepseek.com/v1";
        break;
      case "openai":
        apiKey = process.env.OPENAI_API_KEY;
        baseURL = "https://api.openai.com/v1";
        break;
      case "zhipu":
        apiKey = process.env.ZHIPU_API_KEY;
        baseURL = "https://open.bigmodel.cn/api/paas/v4";
        break;
      case "qwen":
        apiKey = process.env.DASHSCOPE_API_KEY;
        baseURL = "https://dashscope.aliyuncs.com/compatible-mode/v1";
        break;
      default:
        apiKey = process.env.DEEPSEEK_API_KEY;
        baseURL = "https://api.deepseek.com/v1";
    }

    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "未配置 API Key", provider }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // 根据模式选择 system prompt
    const systemPrompt =
      MODE_PROMPTS[mode] || MODE_PROMPTS.default;

    const apiMessages = [
      { role: "system", content: systemPrompt },
      ...messages,
    ];

    const apiRes = await fetch(`${baseURL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: modelName,
        messages: apiMessages,
        stream: true,
      }),
    });

    if (!apiRes.ok || !apiRes.body) {
      const errText = await apiRes.text().catch(() => "未知错误");
      return new Response(
        JSON.stringify({ error: `API 错误 ${apiRes.status}: ${errText}` }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // 转换 SSE 流为简单的文本流
    const reader = apiRes.body.getReader();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async pull(controller) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            controller.close();
            return;
          }
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const parsed = JSON.parse(data);
              const delta = parsed?.choices?.[0]?.delta?.content;
              if (delta) {
                controller.enqueue(new TextEncoder().encode(delta));
              }
            } catch {}
          }
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: any) {
    console.error("[chat] error:", error);
    return new Response(
      JSON.stringify({ error: error?.message || "请求失败" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
