import * as migration_20261207_081945_init from './20261207_081945_init';

export const migrations = [
  {
    up: migration_20261207_081945_init.up,
    down: migration_20261207_081945_init.down,
    name: '20261207_081945_init'
  },
];
