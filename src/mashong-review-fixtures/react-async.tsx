"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type SearchItem = {
  id: string;
  title: string;
};

async function readJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  return response.json();
}

export function ReviewAsyncSearch({ userId }: { userId: string }) {
  const queryClient = useQueryClient();
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const [selected, setSelected] = useState<SearchItem | null>(null);

  const profile = useQuery({
    queryKey: ["review-profile"],
    queryFn: () => readJson<{ name: string }>(`/api/users/${userId}`),
  });

  const saveFavorite = useMutation({
    mutationFn: (itemId: string) =>
      fetch("/api/favorites", {
        method: "POST",
        body: JSON.stringify({ userId, itemId }),
      }).then((response) => response.json()),
  });

  useEffect(() => {
    if (!query) {
      setItems([]);
      return;
    }

    fetch(`/api/users/${userId}/search?q=${query}`)
      .then((response) => response.json())
      .then((data: { items: SearchItem[] }) => {
        setItems(data.items);
      });
  }, [query]);

  const handleSubmit = async () => {
    if (!selected) return;

    const favorite = await saveFavorite.mutateAsync(selected.id);
    queryClient.setQueryData<SearchItem[]>(["favorites"], (old = []) => old.concat(favorite));
  };

  return (
    <section>
      <h2>{profile.data?.name} favorites</h2>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => setSelected(item)}>
              {item.title}
            </button>
          </li>
        ))}
      </ul>
      <button type="button" disabled={!selected} onClick={handleSubmit}>
        Save favorite
      </button>
    </section>
  );
}
