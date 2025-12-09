import React from "react";
import { useNavigate } from "react-router-dom";
import activityData from "../data/activityData";
import ActivityCard from "./ActivityCard";
import "./css/Activity.css";

const ActivityPage = () => {
  const navigate = useNavigate();

  // แบ่ง activityData ออกเป็น 2 กลุ่ม
  const midIndex = Math.ceil(activityData.length / 2);
  const firstHalf = activityData.slice(0, midIndex);
  const secondHalf = activityData.slice(midIndex);

  return (
    <div className="columns6">
      <div className="img-activity2">
        <div>
          <img
            src="/image/P2.png"
            alt="Icon"
            className="activity-page"
            style={{ width: 400 }}
          />
        </div>

        {/* กล่องกิจกรรมชุดที่ 1 */}
        <div className="activity-container1">
          {firstHalf.map((activity, index) => (
            <ActivityCard
              key={index}
              images={activity.images}
              title={activity.title}
              date={activity.date}
            />
          ))}
        </div>

        {/* กล่องกิจกรรมชุดที่ 2 
        <div className="activity-container2">
          {secondHalf.map((activity, index) => (
            <ActivityCard
              key={index + midIndex} // เลื่อน index ไปเพื่อความไม่ซ้ำ
              images={activity.images}
              title={activity.title}
              date={activity.date}
            />
          ))}
        </div>*/}
      </div>

      <div className="button-activity1">
        <button
          className="btn-activity"
          onClick={() => navigate("/HomePage/ActivityPageAll")}
        >
          ทั้งหมด
        </button>
      </div>
    </div>
  );
};

export default ActivityPage;
