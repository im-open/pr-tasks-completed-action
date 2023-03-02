import getTasks, { DEFAULT_PATTERN } from './tasks';

it('Should find no tasks in an empty body', () => {
  const tasks = getTasks(new RegExp(DEFAULT_PATTERN, 'gm'), '');
  expect(tasks).toHaveLength(0);
});

it('Should find no tasks from body', () => {
  const tasks = getTasks(new RegExp(DEFAULT_PATTERN, 'gm'), ' -  [] Do Something');
  expect(tasks).toHaveLength(0);
});

it('Should find incomplete task', () => {
  const tasks = getTasks(new RegExp(DEFAULT_PATTERN, 'gm'), '- [ ] Do Something');
  expect(tasks).toEqual([
    {
      checked: false,
      name: 'Do Something'
    }
  ]);
});

it('Should find incomplete task varient', () => {
  const tasks = getTasks(new RegExp(DEFAULT_PATTERN, 'gm'), ' -  [  ] Do Something');
  expect(tasks).toEqual([
    {
      checked: false,
      name: 'Do Something'
    }
  ]);
});

it('Should find complete task', () => {
  const tasks = getTasks(new RegExp(DEFAULT_PATTERN, 'gm'), '- [x] Do Something');
  expect(tasks).toEqual([
    {
      checked: true,
      name: 'Do Something'
    }
  ]);
});

it('Should find both complete and incomplete tasks', () => {
  const tasks = getTasks(
    new RegExp(DEFAULT_PATTERN, 'gm'),
    `
  - [x] Do Something
  - [ ] Do Something else
  - [ ] Don't forget this
  - [X] Don't forgot this one as well
  `
  );

  expect(tasks).toEqual([
    {
      checked: true,
      name: 'Do Something'
    },
    {
      checked: false,
      name: 'Do Something else'
    },
    {
      checked: false,
      name: "Don't forget this"
    },
    {
      checked: true,
      name: "Don't forgot this one as well"
    }
  ]);
});
