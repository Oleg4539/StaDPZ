import { useContext } from "react";
import { GameSettingsContext } from "../context/GameSettingsContext";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";

const schema = yup.object({
  pairs: yup.number().min(2).max(8).required(),
  difficulty: yup.string().required(),
});

export default function StartPage() {
  const { setSettings, settings } = useContext(GameSettingsContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: settings,
  });

  const onSubmit = (data) => {
    setSettings(data);

    const userId = Date.now(); // dynamic id
    navigate(`/game/${userId}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Game Settings</h2>

      <label>Pairs:</label>
      <input type="number" {...register("pairs")} />
      {errors.pairs && <p>{errors.pairs.message}</p>}

      <label>Difficulty:</label>
      <select {...register("difficulty")}>
        <option value="normal">Normal</option>
        <option value="hard">Hard</option>
      </select>

      <button type="submit">Start Game</button>
    </form>
  );
}