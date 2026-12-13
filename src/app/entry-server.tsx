// @refresh reload
import { createHandler, StartServer } from '@solidjs/start/server';
import { Document } from './document/document';

export default createHandler(() => <StartServer document={Document} />);
