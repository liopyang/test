import React from 'react';
import {Series} from 'remotion';
import {scenes} from './data/scenes';
import {Scene} from './scenes/Scene';

export const DeployWebsite = () => <Series>{scenes.map((scene) => <Series.Sequence key={scene.title} durationInFrames={scene.duration} premountFor={30}><Scene data={scene}/></Series.Sequence>)}</Series>;
