
import { Truck, Tag } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-inner">
        <span><Truck size={15} /> Delivery across India</span>
        <span className="announcement-offer">
          <Tag size={15} /> SPECIAL OFFERS ON BIKE SPARE PARTS
        </span>
        <span>Support for every rider</span>
      </div>
    </div>
  );
}
