import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';


platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));




  // "node_modules/prismjs/themes/prism-okaidia.css"

  // "node_modules/prismjs/prism.js",
  //             "node_modules/prismjs/components/prism-csharp.min.js",
  //             "node_modules/prismjs/components/prism-css.min.js"