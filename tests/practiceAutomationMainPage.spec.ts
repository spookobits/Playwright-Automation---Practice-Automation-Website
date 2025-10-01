import { test } from '@playwright/test';
import { JavaScriptDelaysPage } from '../Page-Object/JavaScriptDelaysPage';
import { FormsFieldsPage } from '../Page-Object/FormFieldsPage';
import { PopupPage } from '../Page-Object/PopupsPage';
import { SliderPage } from '../Page-Object/SliderPage';
import { CalendarPage } from '../Page-Object/CalendarPage';
import { ModalsPage } from '../Page-Object/ModalsPage';
import { TablesPage } from '../Page-Object/TablesPage';
import { WindowOperationsPage } from '../Page-Object/WindowOperationsPage';
import { HoverPage } from '../Page-Object/HoverPage';
import { AdsPage } from '../Page-Object/AdsPage';
import { GesturesPage } from '../Page-Object/GesturesPage';
import { FileDownloadPage } from '../Page-Object/FileDownloadPage';
import { ClickEventsPage } from '../Page-Object/ClickEventsPage';
import { SpinnersPage } from '../Page-Object/SpinnerPage';
import { FileUploadPage } from '../Page-Object/FileUploadPage';
import { IFramesPage } from '../Page-Object/iFramesPage';
import { BrokenImagesPage } from '../Page-Object/BrokenImagesPage';
import { BrokenLinksPage } from '../Page-Object/BrokenLinksPage';
import { AccordionsPage } from '../Page-Object/AccordionsPage';

test.beforeEach(async({page}) => {
  await page.goto('/')
})


test.describe('Validate each Practice automation Main Page', () => {

  test('JavaScript Delays Page', async ({page}) => {
    const onJavaScriptDelaysPage = new JavaScriptDelaysPage (page)
    await onJavaScriptDelaysPage.onJavaScriptDelaysPage()
  })

  test('Form Fields Page', async ({page}) => {
    const onFormFieldsPage = new FormsFieldsPage (page)
    await onFormFieldsPage.onFormFieldsPage()
  })

  test('Popups Page',async ({page}) => {
    const onPopUpPage = new PopupPage (page)
    await onPopUpPage.onPopupPage()
  })

  test('Slider Page', async({page}) => {
    const onSliderPage = new SliderPage (page)
    await onSliderPage.onSliderPage()
  })

  test('Calendar Page', async ({page}) => {
    const onCalendarsPage = new CalendarPage (page)
    await onCalendarsPage.onCalendarsPage()
  })

  test('Modals Page', async ({page}) => {
    const onModalsPage = new ModalsPage (page)
    await onModalsPage.onModalsPage()
  })

  test('Tables Page', async ({page}) => {
    const onTablesPage = new TablesPage (page)
    await onTablesPage.onTablesPage()
  })

  test('Window Operations Page', async ({page}) => {
    const onWindowOperationsPage = new WindowOperationsPage(page)
    await onWindowOperationsPage.onWindowOperationsPage()
  })

  test('Hover Page', async ({page}) => {
    const onHoverPage = new HoverPage(page)
    await onHoverPage.onHoverPage()
  })

  test('Ads Page', async ({page}) => {
    const onAdsPage = new AdsPage (page)
    await onAdsPage.onAdsPage()
  })

  test('Gestures Page', async ({page}) => {
    const onGesturesPage = new GesturesPage(page)
    await onGesturesPage.onGesturesPage()
  })

  test('File Download Page', async ({page}) => {
    const onFiledownloadPage = new FileDownloadPage(page)
    await onFiledownloadPage.onFileDownloadPage()
  })

  test('Click Events Page', async ({page}) => {
    const onclickEventsPage = new ClickEventsPage(page)
    await onclickEventsPage.onClickEventsPage()
  })

  test('Spinners Page', async ({page}) => {
    const onSpinnersPage = new SpinnersPage(page)
    await onSpinnersPage.onSpinnersPage()
  })

  test('File Upload Page', async ({page}) => {
    const onFileUploadPage = new FileUploadPage(page)
    await onFileUploadPage.onFileUploadPage()
  })

  test('IFrames Page', async ({page}) => {
    const onIframesPage = new IFramesPage(page)
    await onIframesPage.onIframesPage()
  })

  test('Broker Images Page', async ({page}) => {
    const onbrokerImagePage = new BrokenImagesPage(page)
    await onbrokerImagePage.onBrokenImagesPage()
  })

  test('Broker Links Page', async ({page}) => {
    const onBrokerLinksPage = new BrokenLinksPage(page)
    await onBrokerLinksPage.onBrokenLinksPage()
  })

  test('Accordions Page', async ({page}) => {
    const onAccordionsPage = new AccordionsPage(page)
    await onAccordionsPage.onAccordionsPage()
  })


})