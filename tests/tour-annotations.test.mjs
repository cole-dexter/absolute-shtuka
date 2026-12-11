import test from 'node:test';
import assert from 'node:assert/strict';
import {placeSceneNote} from '../docs/tour-annotations.js';

test('a portrait orbit at different viewport sizes keeps the arrow outside its caption',()=>{
  for (const [width,height,w,h] of [[320,150,116,59],[382,250,126,78],[988,596,188,74]]) {
    for (const point of [[8,8],[width-8,height-8],[width*.5,height*.5],[width*.26,height*.75]]) {
      const box=placeSceneNote(point,width,height,w,h);
      assert.ok(box);
      assert.ok(box.x>=0 && box.x+w<=width && box.y>=0 && box.y+h<=height);
      assert.ok(box.distance>20);
      assert.ok(box.startX===box.x || box.startX===box.x+w || box.startY===box.y || box.startY===box.y+h);
    }
  }
});

test('scene callouts avoid the toolbar and chart legend where there is free space',()=>{
  const obstacles=[{x:0,y:0,w:500,h:40},{x:0,y:145,w:170,h:24},{x:0,y:190,w:500,h:40}];
  for (const point of [[90,80],[390,82],[190,160]]) {
    const {x,y}=placeSceneNote(point,500,230,165,64,obstacles);
    for (const obstacle of obstacles) {
      assert.ok(x>=obstacle.x+obstacle.w || x+165<=obstacle.x || y>=obstacle.y+obstacle.h || y+64<=obstacle.y);
    }
  }
  assert.equal(placeSceneNote([10,10],70,24,100,50),null);
});
