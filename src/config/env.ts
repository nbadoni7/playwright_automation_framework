import { ConfigType } from '../models/Config';
import dev from './dev.env';
import uat from './uat.env';

const env = process.env.TEST_ENV || 'dev';

const configs: Record<string, ConfigType> = {
  dev,
  uat
};

if (!configs[env]) {
  throw new Error(`Invalid TEST_ENV: ${env}`);
}

export default configs[env];