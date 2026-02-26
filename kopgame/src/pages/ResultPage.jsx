import { useParams, useNavigate } from "react-router-dom";

export default function ResultPage() {
  const { userId } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h2>Game Finished</h2>
      <p>User ID: {userId}</p>

      <button onClick={() => navigate("/")}>
        Back to Start
      </button>
    </div>
  );
}