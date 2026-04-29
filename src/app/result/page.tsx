import { ResultClient } from "@/components/ResultClient";

type ResultPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const params = await searchParams;
  const type = single(params.type);
  const petName = single(params.pet);
  const species = single(params.species);

  return (
    <ResultClient
      initialPetName={petName}
      initialSpecies={species}
      initialType={type}
    />
  );
}

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

