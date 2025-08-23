import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertTourApplicationSchema, type InsertTourApplication } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Globe, CheckCircle, XCircle } from "lucide-react";

export default function TourApplication() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertTourApplication>({
    resolver: zodResolver(insertTourApplicationSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      birthdate: "",
      address: "",
      emergencyName: "",
      emergencyPhone: "",
      relationship: "",
      tourPackage: "",
      departureDate: "",
      participants: "",
      roomType: "",
      specialRequests: "",
      paymentMethod: "",
      budget: "",
      privacyAgreement: "false",
      tourTerms: "false",
      marketingAgreement: "false",
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: InsertTourApplication) => {
      return await apiRequest("POST", "/api/tour-applications", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "청약서 제출 완료",
        description: "청약서가 성공적으로 제출되었습니다. 담당자가 24시간 내에 연락드리겠습니다.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "제출 실패",
        description: "제출 중 오류가 발생했습니다. 다시 시도해 주세요.",
        variant: "destructive",
      });
      console.error("Submission error:", error);
    },
  });

  const onSubmit = (data: InsertTourApplication) => {
    submitMutation.mutate(data);
  };

  const getMinDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 7);
    return date.toISOString().split('T')[0];
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <CheckCircle className="h-16 w-16 text-success mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">제출 완료</h1>
            <p className="text-gray-600 mb-6">
              청약서가 성공적으로 제출되었습니다.<br />
              담당자가 24시간 내에 연락드리겠습니다.
            </p>
            <Button onClick={() => setIsSubmitted(false)} data-testid="button-new-application">
              새 청약서 작성
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-noto">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">현대투어플랜</h1>
              <p className="text-sm text-gray-600">여행 상품 청약서</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Form */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          {/* Form Header */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">투어플랜 신청서</h2>
            <p className="text-gray-600">
              아래 정보를 정확히 입력해 주시기 바랍니다. <span className="text-error">*</span> 표시는 필수 입력 항목입니다.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8" data-testid="form-tour-application">
              {/* Personal Information Section */}
              <section className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-3">개인정보</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>성명 <span className="text-error">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="홍길동" data-testid="input-name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>연락처 <span className="text-error">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="010-1234-5678" data-testid="input-phone" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이메일 <span className="text-error">*</span></FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="example@email.com" data-testid="input-email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="birthdate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>생년월일 <span className="text-error">*</span></FormLabel>
                        <FormControl>
                          <Input type="date" data-testid="input-birthdate" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>주소 <span className="text-error">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="서울특별시 강남구 테헤란로 123" data-testid="input-address" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </section>

              {/* Emergency Contact Section */}
              <section className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-3">비상연락처</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="emergencyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>비상연락처 성명 <span className="text-error">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="김영희" data-testid="input-emergency-name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="emergencyPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>비상연락처 번호 <span className="text-error">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="010-9876-5432" data-testid="input-emergency-phone" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="relationship"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>관계 <span className="text-error">*</span></FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-relationship">
                              <SelectValue placeholder="관계를 선택해 주세요" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="부모">부모</SelectItem>
                            <SelectItem value="배우자">배우자</SelectItem>
                            <SelectItem value="자녀">자녀</SelectItem>
                            <SelectItem value="형제/자매">형제/자매</SelectItem>
                            <SelectItem value="친구">친구</SelectItem>
                            <SelectItem value="기타">기타</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </section>

              {/* Tour Information Section */}
              <section className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-3">투어 정보</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="tourPackage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>투어 상품 <span className="text-error">*</span></FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-tour-package">
                              <SelectValue placeholder="투어 상품을 선택해 주세요" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="유럽 8일">유럽 8일 패키지</SelectItem>
                            <SelectItem value="일본 4일">일본 4일 패키지</SelectItem>
                            <SelectItem value="동남아 5일">동남아 5일 패키지</SelectItem>
                            <SelectItem value="미국 서부 7일">미국 서부 7일 패키지</SelectItem>
                            <SelectItem value="국내 제주 3일">국내 제주 3일 패키지</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="departureDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>출발 희망일 <span className="text-error">*</span></FormLabel>
                        <FormControl>
                          <Input type="date" min={getMinDate()} data-testid="input-departure-date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="participants"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>참가 인원 <span className="text-error">*</span></FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-participants">
                              <SelectValue placeholder="인원을 선택해 주세요" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1">1명</SelectItem>
                            <SelectItem value="2">2명</SelectItem>
                            <SelectItem value="3">3명</SelectItem>
                            <SelectItem value="4">4명</SelectItem>
                            <SelectItem value="5">5명 이상</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="roomType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>객실 타입 <span className="text-error">*</span></FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-room-type">
                              <SelectValue placeholder="객실 타입을 선택해 주세요" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="single">싱글룸</SelectItem>
                            <SelectItem value="double">더블룸</SelectItem>
                            <SelectItem value="twin">트윈룸</SelectItem>
                            <SelectItem value="family">패밀리룸</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="specialRequests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>특별 요청사항</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="음식 알레르기, 접근성 요구사항, 기타 특별한 요청사항이 있으시면 자세히 적어주세요."
                          className="resize-none"
                          rows={4}
                          data-testid="textarea-special-requests"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </section>

              {/* Payment Information Section */}
              <section className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-3">결제 정보</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>결제 방법 <span className="text-error">*</span></FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-payment-method">
                              <SelectValue placeholder="결제 방법을 선택해 주세요" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="card">신용카드</SelectItem>
                            <SelectItem value="bank">계좌이체</SelectItem>
                            <SelectItem value="installment">할부</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>예산 범위</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-budget">
                              <SelectValue placeholder="예산 범위를 선택해 주세요" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="under-1m">100만원 미만</SelectItem>
                            <SelectItem value="1m-2m">100만원 ~ 200만원</SelectItem>
                            <SelectItem value="2m-3m">200만원 ~ 300만원</SelectItem>
                            <SelectItem value="3m-5m">300만원 ~ 500만원</SelectItem>
                            <SelectItem value="over-5m">500만원 이상</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </section>

              {/* Agreement Section */}
              <section className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-3">약관 동의</h3>
                
                <div className="space-y-4 bg-gray-50 rounded-lg p-4">
                  <FormField
                    control={form.control}
                    name="privacyAgreement"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value === "true"}
                            onCheckedChange={(checked) => field.onChange(checked ? "true" : "false")}
                            data-testid="checkbox-privacy-agreement"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            <span className="text-error">*</span> 개인정보 수집 및 이용에 동의합니다.{" "}
                            <span className="text-primary underline hover:text-blue-700 cursor-pointer">자세히 보기</span>
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="tourTerms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value === "true"}
                            onCheckedChange={(checked) => field.onChange(checked ? "true" : "false")}
                            data-testid="checkbox-tour-terms"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            <span className="text-error">*</span> 투어 이용약관에 동의합니다.{" "}
                            <span className="text-primary underline hover:text-blue-700 cursor-pointer">자세히 보기</span>
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="marketingAgreement"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value === "true"}
                            onCheckedChange={(checked) => field.onChange(checked ? "true" : "false")}
                            data-testid="checkbox-marketing-agreement"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            마케팅 정보 수신에 동의합니다 (선택){" "}
                            <span className="text-primary underline hover:text-blue-700 cursor-pointer">자세히 보기</span>
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
              </section>

              {/* Submit Button */}
              <div className="pt-6 border-t border-gray-200">
                <Button 
                  type="submit" 
                  className="w-full py-4 px-6 text-lg font-medium"
                  disabled={submitMutation.isPending}
                  data-testid="button-submit"
                >
                  {submitMutation.isPending ? "제출 중..." : "청약서 제출하기"}
                </Button>
                <p className="text-xs text-gray-500 mt-3 text-center">
                  제출하시면 담당자가 24시간 내에 연락드리겠습니다.
                </p>
              </div>
            </form>
          </Form>
        </div>
      </main>
    </div>
  );
}
