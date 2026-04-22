const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs/promises');
const path = require('path');

/**
 * Adds the local Maven repo required by @react-native-async-storage/async-storage
 * (org.asyncstorage.shared_storage:storage-android).
 */
function withAsyncStorageMavenRepo(config) {
  return withDangerousMod(config, [
    'android',
    async (config) => {
      const buildGradlePath = path.join(config.modRequest.platformProjectRoot, 'build.gradle');
      let contents = await fs.readFile(buildGradlePath, 'utf8');
      const marker = '@react-native-async-storage/async-storage/android/local_repo';
      if (contents.includes(marker)) {
        return config;
      }
      const jitpack = "maven { url 'https://www.jitpack.io' }";
      if (!contents.includes(jitpack)) {
        throw new Error(
          'withAsyncStorageMavenRepo: expected jitpack maven entry in android/build.gradle'
        );
      }
      const addition = `${jitpack}
    maven { url "$rootDir/../node_modules/@react-native-async-storage/async-storage/android/local_repo" }`;
      contents = contents.replace(jitpack, addition);
      await fs.writeFile(buildGradlePath, contents);
      return config;
    },
  ]);
}

module.exports = withAsyncStorageMavenRepo;
