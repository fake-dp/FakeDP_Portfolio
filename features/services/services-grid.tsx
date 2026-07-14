import { ServiceCard } from "@/components/common/service-card";
import { MotionStagger } from "@/components/common/motion-stagger";
import { services } from "@/content/services";

// 서비스 7종 앵커 그리드(03-4). 각 카드 id=service.id(S-5), scroll-margin은 globals [id].
export function ServicesGrid() {
  return (
    <MotionStagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </MotionStagger>
  );
}
