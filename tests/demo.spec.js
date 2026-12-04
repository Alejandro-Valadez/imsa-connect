const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const demoUrl = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
const stateKey = 'imsa-connect-demo-v1';
const stored = page => page.evaluate(key => JSON.parse(localStorage.getItem(key)), stateKey);
const nav = (page, target) => page.locator(`[data-action="nav"][data-page="${target}"]:visible`).first().click();
const role = (page, value) => page.getByRole('combobox', { name: 'Workspace view' }).selectOption(value);

test.beforeEach(async ({ page }) => {
  await page.goto(demoUrl);
});

test('six-step guided tour completes and keeps student interest connected to staff', async ({ page }) => {
  await page.getByRole('button', { name: 'Guided tour', exact: true }).click();
  const guide = page.getByRole('complementary', { name: 'Presentation guide' });
  await expect(guide).toContainText('Home puts campus life in one place');
  await guide.getByRole('button', { name: 'Next' }).click();
  await expect(guide).toContainText('Interests sort what students see');
  await page.getByRole('button', { name: 'Photography', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Photography', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await guide.getByRole('button', { name: 'Next' }).click();
  await expect(guide).toContainText('Students show interest before staff plan');
  await page.getByRole('button', { name: 'I’m interested', exact: true }).click();
  await expect(page.locator('.event-foot')).toContainText('37 interested');
  await guide.getByRole('button', { name: 'Next' }).click();
  await expect(guide).toContainText('Residence Life sees the same number');
  await expect(page.getByTestId('staff-trip-count')).toHaveText('37');
  await guide.getByRole('button', { name: 'Next' }).click();
  await expect(guide).toContainText('Hallway screens show public events only');
  await expect(page.locator('.kiosk-app')).toBeVisible();
  await guide.getByRole('button', { name: 'Next' }).click();
  await expect(guide).toContainText('Start with one hall');
  await expect(page.getByRole('heading', { name: 'REACH', exact: true })).toBeVisible();
  await guide.getByRole('button', { name: 'Finish tour' }).click();
  await expect(guide).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Hey, Alejandro.' })).toBeVisible();
});

test('trip interest can be added and removed without becoming a registration', async ({ page }) => {
  await page.getByRole('button', { name: 'Explore the trip' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('does not register you or approve off-campus travel');
  await dialog.getByRole('button', { name: 'I’m interested' }).click();
  await expect(dialog).toContainText('37 students interested');
  await dialog.getByRole('button', { name: 'Close dialog' }).click();
  await nav(page, 'calendar');
  await expect(page.getByText('Interest only', { exact: true })).toBeVisible();
  await role(page, 'staff');
  await expect(page.getByTestId('staff-trip-count')).toHaveText('37');
  await role(page, 'student');
  await page.getByRole('button', { name: 'Explore the trip' }).click();
  await dialog.getByRole('button', { name: 'Interested', exact: true }).click();
  await expect(dialog).toContainText('36 students interested');
  await dialog.getByRole('button', { name: 'Close dialog' }).click();
  await role(page, 'staff');
  await expect(page.getByTestId('staff-trip-count')).toHaveText('36');
});

test('community poll is a reversible single vote and staff totals reflect it', async ({ page }) => {
  const city = page.locator('[data-action="vote"][data-id="city"]');
  const movie = page.locator('[data-action="vote"][data-id="movie"]');
  await city.click();
  await expect(city).toHaveAttribute('aria-pressed', 'true');
  await expect(city.locator('.poll-count')).toHaveText('37');
  await expect(page.locator('.poll-caption')).toContainText('84 votes');
  await movie.click();
  await expect(city).toHaveAttribute('aria-pressed', 'false');
  await expect(city.locator('.poll-count')).toHaveText('36');
  await expect(movie.locator('.poll-count')).toHaveText('29');
  await expect(page.locator('.poll-caption')).toContainText('84 votes');
  await movie.click();
  await expect(movie).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.poll-caption')).toContainText('83 votes');
  expect((await stored(page)).poll).toBeNull();
});

test('saved events persist after reload and can be removed', async ({ page }) => {
  await nav(page, 'discover');
  await page.getByRole('button', { name: 'Save Chicago museum day', exact: true }).click();
  await page.reload();
  await nav(page, 'saved');
  await expect(page.locator('.event-card')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Chicago museum day', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Remove Chicago museum day from saved', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Nothing saved yet' })).toBeVisible();
});

test('profile edits and interests persist and influence recommendations', async ({ page }) => {
  await nav(page, 'profile');
  await expect(page.getByRole('button', { name: 'Explore Photography Society' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Photography', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Explore Photography Society' })).toBeVisible();
  await page.getByRole('button', { name: 'Edit profile' }).click();
  await page.getByRole('textbox', { name: 'Display name' }).fill('Alex <Test>');
  await page.getByRole('textbox', { name: 'Bio' }).fill('Photography & technology <b>curious</b>');
  await page.getByRole('button', { name: 'Save profile' }).click();
  await page.reload();
  await nav(page, 'profile');
  await expect(page.getByRole('button', { name: 'Photography', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('heading', { name: 'Alex <Test>', exact: true })).toBeVisible();
  await expect(page.getByText('Photography & technology <b>curious</b>', { exact: true })).toBeVisible();
  await expect(page.locator('.profile-head b')).toHaveCount(0);
  await nav(page, 'discover');
  await expect(page.locator('.event-card').first().getByRole('button', { name: 'Chicago museum day', exact: true })).toBeVisible();
});

test('messages are escaped, channel-specific, local, and persistent', async ({ page }) => {
  const outgoing = [];
  page.on('request', request => { if (/^https?:/.test(request.url())) outgoing.push(request.url()); });
  await nav(page, 'messages');
  const payload = '<img src=x onerror="window.__messageXss=1"> Hello & welcome';
  await page.getByRole('textbox', { name: 'Message', exact: true }).fill(payload);
  await page.getByRole('button', { name: 'Send demo message' }).click();
  await expect(page.locator('.message.mine .bubble p')).toHaveText(payload);
  await expect(page.locator('.message.mine img')).toHaveCount(0);
  expect(await page.evaluate(() => window.__messageXss)).toBeUndefined();
  await page.locator('[data-action="channel"][data-id="hall"]').click();
  await expect(page.locator('.message.mine')).toHaveCount(0);
  await page.reload();
  await nav(page, 'messages');
  await expect(page.locator('.message.mine .bubble p')).toHaveText(payload);
  await expect(page.getByText('Demo chat. Messages stay in this browser and are not sent to anyone.')).toBeVisible();
  expect(outgoing).toEqual([]);
});

test('club memberships and calendar joins can be added, persisted, and removed', async ({ page }) => {
  await nav(page, 'clubs');
  const club = page.locator('.club-card').filter({ has: page.getByRole('heading', { name: 'Photography Society' }) });
  await club.getByRole('button', { name: 'Join club' }).click();
  await expect(club.getByRole('button', { name: 'Joined', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await nav(page, 'clubs');
  await expect(club).toContainText('39 members');
  await club.getByRole('button', { name: 'Joined', exact: true }).click();
  await expect(club).toContainText('38 members');
  await nav(page, 'discover');
  const basketball = page.locator('.event-card').filter({ has: page.getByRole('button', { name: 'Open gym', exact: true }) });
  await basketball.getByRole('button', { name: 'Join', exact: true }).click();
  await nav(page, 'calendar');
  await expect(page.getByRole('heading', { name: 'Open gym', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'View details' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Joined', exact: true }).click();
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await expect(page.getByRole('heading', { name: 'Open gym', exact: true })).toHaveCount(0);
});

test('staff can save a planning draft without publishing or contacting services', async ({ page }) => {
  await role(page, 'staff');
  await nav(page, 'planning');
  await page.getByRole('button', { name: 'Create planning draft' }).click();
  await page.getByRole('textbox', { name: 'Proposed experience' }).fill('Chicago museum day — accessibility review');
  await page.getByRole('textbox', { name: 'Planning notes' }).fill('Confirm wheelchair access & transport <sample>.');
  await page.getByRole('button', { name: 'Save planning draft' }).click();
  await expect(page.getByText('Draft prepared', { exact: true })).toBeVisible();
  await page.reload();
  await role(page, 'staff');
  await nav(page, 'planning');
  await page.getByRole('button', { name: 'View planning draft' }).click();
  await expect(page.getByRole('textbox', { name: 'Proposed experience' })).toHaveValue('Chicago museum day — accessibility review');
  await expect(page.getByRole('textbox', { name: 'Planning notes' })).toHaveValue('Confirm wheelchair access & transport <sample>.');
  await expect(page.getByRole('dialog')).toContainText('does not publish a trip, reserve transport, or notify students');
});

test('public campus screen never offers private profile, message, save, or join controls', async ({ page }) => {
  await role(page, 'kiosk');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('This week on campus');
  await expect(page.locator('[data-action="nav"],[data-action="save"],[data-action="join"],[data-action="trip"],[data-action="locker"],#view-select')).toHaveCount(0);
  await expect(page.locator('.kiosk-app')).not.toContainText('Alejandro');
  await page.getByRole('button', { name: 'Explore the trip' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Personal actions belong on your own device');
  await expect(dialog.locator('[data-action="save"],[data-action="join"],[data-action="trip"]')).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Back to campus screen' }).click();
  await page.getByRole('button', { name: 'Exit screen' }).click();
  await expect(page.getByRole('combobox', { name: 'Workspace view' })).toHaveValue('student');
});

test('reset clears all modified state and returns the presentation to its baseline', async ({ page }) => {
  await page.evaluate(key => localStorage.setItem(key, JSON.stringify({ version:1, interests:['Photography'], saved:['museum'], joined:['basketball'], trip:true, poll:'city', clubs:['photo'], liked:true, name:'Changed Name', bio:'Changed bio', messages:{makers:['message'],hall:[],music:[]}, planned:true, planDestination:'Changed destination', planNotes:'Changed notes', idea:'Changed idea' })), stateKey);
  await page.reload();
  await page.getByRole('button', { name: 'Reset demo', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Reset demo', exact: true }).click();
  const state = await stored(page);
  expect(state).toEqual({version:1,interests:['Technology','Basketball','Music'],saved:[],joined:[],trip:false,poll:null,clubs:['makers'],liked:false,name:'Alejandro Valadez',bio:'Curious about tech. Always up for a good idea and a pickup game.',messages:{makers:[],hall:[],music:[]},planned:false});
  await expect(page.getByRole('heading', { name: 'Hey, Alejandro.' })).toBeVisible();
  await role(page, 'staff');
  await expect(page.getByTestId('staff-trip-count')).toHaveText('36');
});

test('keyboard search and dialogs are labelled and Escape closes a modal', async ({ page }) => {
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.keyboard.press('/');
  const search = page.getByRole('searchbox', { name: 'Search events and clubs' });
  await expect(search).toBeFocused();
  await search.fill('museum');
  await page.getByRole('dialog').getByRole('button', { name: 'Chicago museum day' }).click();
  await expect(page.getByRole('dialog')).toHaveAttribute('aria-labelledby', 'dialog-title');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.getByRole('main')).toHaveCount(1);
  expect(await page.locator('img').evaluateAll(images => images.every(image => image.hasAttribute('alt')))).toBe(true);
});

for (const width of [390, 320]) {
  test(`all student, staff, and campus pages fit a ${width}px mobile viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const assertFits = async name => {
      const dimensions = await page.evaluate(() => ({ width:document.documentElement.clientWidth, content:document.documentElement.scrollWidth }));
      expect(dimensions.content, `${name} horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.width + 1);
      await expect(page.getByRole('heading', { level: 1 }), `${name} has a page heading`).toHaveCount(1);
    };
    for (const target of ['home','discover','clubs','calendar','messages','profile','saved','connections']) {
      await nav(page, target);
      await assertFits(target);
    }
    await role(page, 'staff');
    for (const target of ['staff','planning','connections']) {
      await nav(page, target);
      await assertFits(`staff ${target}`);
    }
    await role(page, 'kiosk');
    await assertFits('kiosk');
  });
}
