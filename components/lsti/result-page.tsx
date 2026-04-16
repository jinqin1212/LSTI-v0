"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { personalityTypes, PersonalityType } from "@/lib/lsti-data";
import { RotateCcw, Share2, AlertTriangle, Info } from "lucide-react";

interface ResultPageProps {
  resultCode: string;
  onRestart: () => void;
}

export function ResultPage({ resultCode, onRestart }: ResultPageProps) {
  const personality: PersonalityType | undefined = personalityTypes[resultCode];

  const handleShare = async () => {
    const shareText = `我在LSTI法学生人格测试中测出了【${personality?.code} ${personality?.name}】！\n\n${personality?.quote}\n\n快来测测你是哪种法学生人格👉`;
    const shareUrl = typeof window !== "undefined" ? window.location.origin : "";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "LSTI法学生人格测试",
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // 用户取消分享
        copyToClipboard(shareText + "\n" + shareUrl);
      }
    } else {
      copyToClipboard(shareText + "\n" + shareUrl);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert("已复制到剪贴板，快去分享给朋友吧！");
    });
  };

  if (!personality) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">结果加载失败，请重新测试</p>
            <Button onClick={onRestart} className="mt-4">
              重新测试
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* 结果卡片 */}
        <Card className="border-0 shadow-xl bg-card overflow-hidden">
          {/* 头部装饰 */}
          <div className="bg-primary h-2" />

          <CardContent className="p-6 sm:p-8">
            {/* 人格代码 */}
            <div className="text-center mb-6">
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                <span className="text-primary font-mono font-bold text-lg">
                  {personality.code}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                {personality.name}
              </h1>
              <p className="text-sm text-muted-foreground">
                对应MBTI：{personality.mbti}
              </p>
            </div>

            {/* 经典名言 */}
            <div className="bg-secondary/50 rounded-lg p-4 mb-6">
              <p className="text-center text-foreground italic text-base sm:text-lg">
                {personality.quote}
              </p>
            </div>

            {/* 人格画像 */}
            <div className="mb-6">
              <h2 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-5 bg-primary rounded-full" />
                人格画像
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                {personality.description}
              </p>
            </div>

            {/* 毒舌提醒 */}
            <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4 mb-8">
              <h3 className="font-semibold text-destructive mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                毒舌提醒
              </h3>
              <p className="text-foreground/80 text-sm leading-relaxed">
                {personality.warning}
              </p>
            </div>

            {/* 按钮组 */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                onClick={onRestart}
                className="flex-1"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                重新测试
              </Button>
              <Button onClick={handleShare} className="flex-1">
                <Share2 className="w-4 h-4 mr-2" />
                分享LSTI测试
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 免责声明 */}
        <Card className="border-0 shadow-lg bg-card/80">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-muted-foreground" />
              免责声明（读完视为同意）
            </h3>
            <div className="text-xs sm:text-sm text-muted-foreground space-y-3 leading-relaxed">
              <p>
                本测试（以下简称"LSTI"）由一名在期末考试周濒临崩溃的法学生设计，仅供娱乐目的使用。
              </p>
              <p>本测试不构成且不应被视为构成：</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>职业规划建议（选错方向别怪我）</li>
                <li>心理评估（你的人格不稳定不是我的问题）</li>
                <li>法学院开除依据（学校不认这个）</li>
              </ul>
              <p>在适用法律允许的最大范围内，本测试设计者对以下情形不承担任何责任：</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>因测出PILE而被导师约谈"你还有没有点追求"</li>
                <li>因测出RULE而过度自信，期末考试翻车（理论好不代表能考好）</li>
                <li>因测出JOKE而决定转行做自媒体，浪费了四年学费</li>
                <li>因测出RASH而在模拟法庭上被法官请出去</li>
                <li>因反复测试而耽误的复习时间（建议你立刻关掉去背书）</li>
              </ul>
              <p>测试参与者确认并同意：</p>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>
                  本测试的算法基于一套完全不科学的维度体系，其可靠性与"你考前突击的记忆力"一样不可预测。
                </li>
                <li>
                  同一参与者不同时间测试可能获得不同结果——这不是测试的bug，是你人格的feature。
                </li>
              </ol>
              <p className="text-foreground/60 italic mt-4">
                如果你完整读完了这份免责声明——你大概率是 RULE 或 SOLID。恭喜你，你的严谨用错了地方。但也谢谢你，你是为数不多会读条款的人。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 关于本测试 */}
        <Card className="border-0 shadow-lg bg-card/80">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Info className="w-4 h-4 text-muted-foreground" />
              关于本测试
            </h3>
            <div className="text-xs sm:text-sm text-muted-foreground space-y-3 leading-relaxed">
              <p>
                LSTI（Law Student Type Indicator）是一个纯娱乐性质的法学生人格测试。
              </p>
              <p>
                本测试的所有维度和人格类型均基于法学院内部自嘲文化设计，平等地攻击了所有类型的法学生。如有冒犯——那说明测准了，别嘴硬。
              </p>
              <p>
                测试结果不代表你的真实水平。你的真实水平由你自己定义——虽然你的期末成绩可能不同意。
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
