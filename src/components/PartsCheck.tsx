type Props = { name: string; loaded: number; expected: number };

export default function PartsCheck({ name, loaded, expected }: Props) {
  const good = loaded === expected;
  return (
    <p className={'check ' + (good ? 'good' : 'bad')} role="status">
      {name} files loaded: {loaded} of {expected}. {good ? 'Nothing is missing.' : 'Some files are missing.'}
    </p>
  );
}
