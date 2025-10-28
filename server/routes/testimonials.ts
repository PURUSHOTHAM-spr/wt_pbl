import { buildCrudRouter } from './buildCrudRouter';
import { testimonialsRepo } from '../storage';

export default buildCrudRouter(testimonialsRepo, 'Testimonial');
