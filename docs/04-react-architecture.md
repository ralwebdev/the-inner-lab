# React architecture

The Vite application has a single React Router home route and a fallback. Original sections are isolated into content components, with interactive curriculum, dialog workflows and storage service separate. A small context exposes dialog actions to content sections. Component state owns mobile navigation, curriculum selection, forms and dialog content. Original CSS is retained in a separate stylesheet. Source copy remains untouched in `original/`.

The local-storage adapter retains the original key and record shape so existing prototype registrations remain readable. React text rendering avoids interpolating data into HTML. No backend or authentication is implied.
