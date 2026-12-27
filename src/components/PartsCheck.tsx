import { EXPECTED_ITEMS } from '../data/types';

export default function PartsCheck({ loaded }: { loaded: number }) {
  const good = loaded === EXPECTED_ITEMS;
  return (
    <p className={'check ' + (good ? 'good' : 'bad')} role="status">
      Product files loaded: {loaded} of {EXPECTED_ITEMS}. {good ? 'Nothing is missing.' : 'Some files are missing.'}
    </p>
  );
}
