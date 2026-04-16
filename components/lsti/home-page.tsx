"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Scale } from "lucide-react";

interface HomePageProps {
  onStart: () => void;
}

export function HomePage({ onStart }: HomePageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
      <Card className="w-full max-w-2xl border-0 shadow-xl bg-card">
        <CardContent className="p-6 sm:p-10">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Scale className="w-8 h-8 text-primary" />
            </div>
          </div>

          {/* 标题 */}
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-foreground mb-3">
            LSTI — Law Student Type Indicator
          </h1>

          {/* 副标题 */}
          <p className="text-center text-muted-foreground mb-6 text-sm sm:text-base">
            比你的债法笔记更不靠谱，但比你的模拟法庭队友更懂你。
          </p>

          {/* 说明 */}
          <div className="bg-secondary/50 rounded-lg p-4 mb-6">
            <p className="text-foreground text-sm sm:text-base text-center leading-relaxed">
              18道题，3分钟。从16种法学生人格中，找到你的专属定位。
              <br />
              <span className="text-muted-foreground text-xs sm:text-sm">
                本测试仅供法学院内部自嘲使用。测完别哭，哭也没人给你加绩点。
              </span>
            </p>
          </div>

          {/* 测试说明 */}
          <div className="mb-8">
            <h2 className="font-semibold text-foreground mb-3 text-center">
              测试说明
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">·</span>
                <span>
                  每题请凭第一直觉作答。犹豫超过10秒的——你连选择题都做不完，还想过法考？
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">·</span>
                <span>
                  统计出现最多的字母组合，得出你的人格。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">·</span>
                <span>
                  如果出现平局——恭喜你，你是薛定谔的法学生，人格不稳定是你的常态。
                </span>
              </li>
            </ul>
          </div>

          {/* 开始按钮 */}
          <Button
            onClick={onStart}
            size="lg"
            className="w-full text-base font-semibold"
          >
            开始测试
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
