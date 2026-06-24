import {Composition, Folder, Still} from 'remotion';
import {DeployWebsite} from './Video';
import {Poster} from './components/Poster';

export const RemotionRoot = () => (
  <>
    <Folder name="Bilibili">
      <Composition id="DeployWebsite" component={DeployWebsite} durationInFrames={2700} fps={30} width={1920} height={1080} />
      <Still id="Cover" component={Poster} width={1920} height={1080} />
      <Still id="Thumbnail" component={Poster} width={1280} height={720} />
    </Folder>
  </>
);
