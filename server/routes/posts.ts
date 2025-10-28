import { buildCrudRouter } from './buildCrudRouter';
import { postsRepo } from '../storage';

export default buildCrudRouter(postsRepo, 'BlogPost');
