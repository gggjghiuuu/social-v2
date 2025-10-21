import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { useParams } from "react-router-dom";

export default function Chat() {
  const [me, setMe] = useState({}); //ты
  const [companion, setCompanion] = useState(); // собеседник
  const [masseges, setMasseges] = useState(); // все сообщения в чате
  const [text, setText] = useState();
  const { friend: friendId } = useParams();

  useEffect(() => {
    async function loadMe() {
      const { data } = await supabase.auth.getSession();
      setMe(data?.session.user);
    }
    loadMe();
  }, []);
  useEffect(() => {
    console.log(me);
  }, [me]);
  return <div>Чат пользователя</div>;
}
