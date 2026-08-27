scene.onOverlapTile(SpriteKind.Player, assets.tile`finalSecret3`, function (sprite, location) {
    info.changeScoreBy(43)
    controller.moveSprite(puffle, 0, 0)
    tiles.setCurrentTilemap(tilemap`secretLvl4`)
    IsMove = false
    animation.runImageAnimation(
    puffle,
    assets.animation`Start0`,
    130,
    false
    )
    scene.cameraFollowSprite(puffle)
    scaling.scaleToPercent(puffle, 24, ScaleDirection.Uniformly, ScaleAnchor.Middle)
    tiles.placeOnRandomTile(puffle, assets.tile`miMosaico39`)
    music.setVolume(150)
    music.play(music.createSong(assets.song`initial`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    timer.after(2000, function () {
        IsMove = true
    })
    effects.blizzard.startScreenEffect()
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`MONEYONE`, function (sprite, location) {
    music.setVolume(110)
    music.play(music.createSong(assets.song`subSecret`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    tiles.setTileAt(location, assets.tile`miMosaico27`)
    tiles.setTileAt(tiles.getTileLocation(2, 34), assets.tile`miMosaico17`)
    tiles.setWallAt(tiles.getTileLocation(2, 34), false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico30`, function (sprite, location) {
    info.changeScoreBy(1)
    music.setVolume(110)
    music.play(music.createSong(assets.song`coin`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    tiles.setTileAt(location, assets.tile`miMosaico32`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico42`, function (sprite, location) {
    info.changeScoreBy(110)
    music.setVolume(114)
    music.play(music.createSong(assets.song`coin`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    tiles.setTileAt(location, assets.tile`miMosaico26`)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    if (IsMove) {
        animation.runImageAnimation(
        puffle,
        assets.animation`idleParpadeo`,
        80,
        true
        )
        if (thinIce && (!(puffle.tileKindAt(TileDirection.Bottom, assets.tile`miMosaico7`)) && !(puffle.tileKindAt(TileDirection.Bottom, assets.tile`miMosaico26`)))) {
            baldAnt = puffle.tilemapLocation()
            puffle.y += 16
            if (puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico41`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret1`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret2`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret3`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret4`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico13`) || puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico42`))))))) {
                music.play(music.createSong(assets.song`derretir0`), music.PlaybackMode.InBackground)
                info.changeScoreBy(1)
                tiles.setTileAt(baldAnt, assets.tile`miMosaico26`)
            }
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico29`, function (sprite, location) {
    info.changeScoreBy(1)
    music.setVolume(110)
    music.play(music.createSong(assets.song`coin`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    tiles.setTileAt(location, assets.tile`miMosaico27`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico13`, function (sprite, location) {
    game.setGameOverEffect(true, effects.bubbles)
    music.setVolume(110)
    music.play(music.createSong(assets.song`win`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    game.gameOver(true)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    if (IsMove) {
        animation.runImageAnimation(
        puffle,
        assets.animation`idleParpadeo`,
        80,
        true
        )
        if (thinIce && (!(puffle.tileKindAt(TileDirection.Right, assets.tile`miMosaico7`)) && !(puffle.tileKindAt(TileDirection.Right, assets.tile`miMosaico26`)))) {
            baldAnt = puffle.tilemapLocation()
            puffle.x += 16
            if (puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico41`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret1`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret2`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret3`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret4`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico13`) || puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico42`))))))) {
                music.play(music.createSong(assets.song`derretir0`), music.PlaybackMode.InBackground)
                info.changeScoreBy(1)
                tiles.setTileAt(baldAnt, assets.tile`miMosaico26`)
            }
        }
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (IsMove) {
        animation.runImageAnimation(
        puffle,
        assets.animation`idleParpadeo`,
        80,
        true
        )
        if (thinIce && (!(puffle.tileKindAt(TileDirection.Left, assets.tile`miMosaico7`)) && !(puffle.tileKindAt(TileDirection.Left, assets.tile`miMosaico26`)))) {
            baldAnt = puffle.tilemapLocation()
            puffle.x += -16
            if (puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico41`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret1`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret2`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret3`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret4`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico13`) || puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico42`))))))) {
                music.play(music.createSong(assets.song`derretir`), music.PlaybackMode.InBackground)
                info.changeScoreBy(1)
                tiles.setTileAt(baldAnt, assets.tile`miMosaico26`)
            }
        }
    }
})
info.onCountdownEnd(function () {
    IsMove = false
    controller.moveSprite(puffle, 0, 0)
    music.setVolume(70)
    music.play(music.createSong(assets.song`dead`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    animation.runImageAnimation(
    puffle,
    assets.animation`Lose`,
    100,
    false
    )
    puffle.lifespan = 1800
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico40`, function (sprite, location) {
    controller.moveSprite(puffle, 0, 0)
    sprites.destroy(sharkEnemy)
    tiles.setCurrentTilemap(tilemap`secretLvl1`)
    IsMove = false
    animation.runImageAnimation(
    puffle,
    assets.animation`Start0`,
    130,
    false
    )
    scene.cameraFollowSprite(puffle)
    scaling.scaleToPercent(puffle, 24, ScaleDirection.Uniformly, ScaleAnchor.Middle)
    tiles.placeOnRandomTile(puffle, assets.tile`miMosaico39`)
    music.setVolume(150)
    music.play(music.createSong(assets.song`initial`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    timer.after(2000, function () {
        IsMove = true
        thinIce = true
    })
    info.changeCountdownBy(600)
    effects.blizzard.startScreenEffect()
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`finalSecret4`, function (sprite, location) {
    info.changeScoreBy(53)
    controller.moveSprite(puffle, 0, 0)
    tiles.setCurrentTilemap(tilemap`secretLvl5`)
    IsMove = false
    animation.runImageAnimation(
    puffle,
    assets.animation`Start0`,
    130,
    false
    )
    scene.cameraFollowSprite(puffle)
    scaling.scaleToPercent(puffle, 24, ScaleDirection.Uniformly, ScaleAnchor.Middle)
    tiles.placeOnRandomTile(puffle, assets.tile`miMosaico39`)
    music.setVolume(150)
    music.play(music.createSong(assets.song`initial`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    timer.after(2000, function () {
        IsMove = true
    })
    effects.blizzard.startScreenEffect()
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`finalSecret1`, function (sprite, location) {
    info.changeScoreBy(23)
    controller.moveSprite(puffle, 0, 0)
    tiles.setCurrentTilemap(tilemap`secretLvl2`)
    IsMove = false
    animation.runImageAnimation(
    puffle,
    assets.animation`Start0`,
    130,
    false
    )
    scene.cameraFollowSprite(puffle)
    scaling.scaleToPercent(puffle, 24, ScaleDirection.Uniformly, ScaleAnchor.Middle)
    tiles.placeOnRandomTile(puffle, assets.tile`miMosaico39`)
    music.setVolume(150)
    music.play(music.createSong(assets.song`initial`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    timer.after(2000, function () {
        IsMove = true
    })
    effects.blizzard.startScreenEffect()
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (IsMove) {
        animation.runImageAnimation(
        puffle,
        assets.animation`idleParpadeo`,
        80,
        true
        )
        if (thinIce && (!(puffle.tileKindAt(TileDirection.Top, assets.tile`miMosaico7`)) && !(puffle.tileKindAt(TileDirection.Top, assets.tile`miMosaico26`)))) {
            baldAnt = puffle.tilemapLocation()
            puffle.y += -16
            if (puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico41`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret1`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret2`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret3`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`finalSecret4`) || (puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico13`) || puffle.tileKindAt(TileDirection.Center, assets.tile`miMosaico42`))))))) {
                music.play(music.createSong(assets.song`derretir0`), music.PlaybackMode.InBackground)
                info.changeScoreBy(1)
                tiles.setTileAt(baldAnt, assets.tile`miMosaico26`)
            }
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico31`, function (sprite, location) {
    info.changeScoreBy(1)
    music.setVolume(110)
    music.play(music.createSong(assets.song`coin`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    tiles.setTileAt(location, assets.tile`miMosaico33`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`finalSecret2`, function (sprite, location) {
    info.changeScoreBy(33)
    controller.moveSprite(puffle, 0, 0)
    tiles.setCurrentTilemap(tilemap`secretLvl3`)
    IsMove = false
    animation.runImageAnimation(
    puffle,
    assets.animation`Start0`,
    130,
    false
    )
    scene.cameraFollowSprite(puffle)
    scaling.scaleToPercent(puffle, 24, ScaleDirection.Uniformly, ScaleAnchor.Middle)
    tiles.placeOnRandomTile(puffle, assets.tile`miMosaico39`)
    music.setVolume(150)
    music.play(music.createSong(assets.song`initial`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    timer.after(2000, function () {
        IsMove = true
    })
    effects.blizzard.startScreenEffect()
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico`, function (sprite, location) {
    scene.cameraShake(3, 700)
    IsMove = false
    controller.moveSprite(puffle, 0, 0)
    music.setVolume(70)
    music.play(music.createSong(assets.song`dead`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    animation.runImageAnimation(
    puffle,
    assets.animation`Lose`,
    100,
    false
    )
    puffle.lifespan = 1800
    tiles.setTileAt(location, assets.tile`miMosaico0`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`MONEYTWO`, function (sprite, location) {
    music.setVolume(110)
    music.play(music.createSong(assets.song`subSecret1`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    tiles.setTileAt(location, assets.tile`miMosaico27`)
    tiles.setTileAt(tiles.getTileLocation(4, 30), assets.tile`miMosaico18`)
    tiles.setWallAt(tiles.getTileLocation(4, 30), false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico38`, function (sprite, location) {
    music.setVolume(110)
    music.play(music.createSong(assets.song`subSecret`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    tiles.setTileAt(location, assets.tile`miMosaico32`)
    tiles.setTileAt(tiles.getTileLocation(34, 17), assets.tile`MONEYONE`)
    tiles.setTileAt(tiles.getTileLocation(32, 5), assets.tile`MONEYTWO`)
    tiles.setTileAt(tiles.getTileLocation(2, 34), assets.tile`miMosaico11`)
    tiles.setTileAt(tiles.getTileLocation(4, 30), assets.tile`miMosaico11`)
    tiles.setTileAt(tiles.getTileLocation(4, 29), assets.tile`miMosaico40`)
    tiles.setWallAt(tiles.getTileLocation(2, 34), true)
    tiles.setWallAt(tiles.getTileLocation(4, 30), true)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`miMosaico14`, function (sprite, location) {
    music.setVolume(110)
    music.play(music.createSong(assets.song`walking`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    tiles.setTileAt(location, assets.tile`miMosaico32`)
    tiles.setTileAt(tiles.getTileLocation(36, 26), assets.tile`miMosaico31`)
    tiles.setTileAt(tiles.getTileLocation(36, 28), assets.tile`miMosaico30`)
    tiles.setTileAt(tiles.getTileLocation(34, 28), assets.tile`miMosaico30`)
    tiles.setTileAt(tiles.getTileLocation(34, 31), assets.tile`miMosaico30`)
    tiles.setTileAt(tiles.getTileLocation(37, 31), assets.tile`miMosaico30`)
    tiles.setTileAt(tiles.getTileLocation(34, 26), assets.tile`miMosaico32`)
    tiles.setTileAt(tiles.getTileLocation(35, 26), assets.tile`miMosaico33`)
    tiles.setTileAt(tiles.getTileLocation(37, 26), assets.tile`miMosaico33`)
    for (let catálogo = 0; catálogo <= 3; catálogo++) {
        for (let índice = 0; índice <= 3; índice++) {
            colSum = 37
            filNum = 27
            sum = 2
            colSum = colSum - índice
            filNum = filNum + sum * catálogo
            if (catálogo > 1) {
                filNum = filNum - 1
            }
            tiles.setTileAt(tiles.getTileLocation(colSum, filNum), assets.tile`miMosaico32`)
        }
    }
    tiles.setTileAt(tiles.getTileLocation(35, 28), assets.tile`miMosaico32`)
    tiles.setTileAt(tiles.getTileLocation(37, 28), assets.tile`miMosaico32`)
    tiles.setTileAt(tiles.getTileLocation(35, 31), assets.tile`miMosaico32`)
    tiles.setTileAt(tiles.getTileLocation(36, 31), assets.tile`miMosaico32`)
    for (let índice = 0; índice <= 2; índice++) {
        colSum = 37
        colSum = colSum - índice
        tiles.setTileAt(tiles.getTileLocation(colSum, 33), assets.tile`miMosaico32`)
    }
    tiles.setTileAt(tiles.getTileLocation(37, 35), assets.tile`miMosaico32`)
    tiles.setTileAt(tiles.getTileLocation(37, 34), assets.tile`miMosaico32`)
})
sprites.onDestroyed(SpriteKind.Player, function (sprite) {
    game.setGameOverEffect(false, effects.dissolve)
    music.setVolume(110)
    game.setGameOverPlayable(false, music.melodyPlayable(music.magicWand), false)
    music.setVolume(40)
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    scene.cameraShake(4, 700)
    IsMove = false
    controller.moveSprite(puffle, 0, 0)
    music.setVolume(70)
    music.play(music.createSong(assets.song`dead`), music.PlaybackMode.InBackground)
    music.setVolume(40)
    animation.runImageAnimation(
    puffle,
    assets.animation`Lose`,
    100,
    false
    )
    puffle.lifespan = 1800
})
let sum = 0
let filNum = 0
let colSum = 0
let baldAnt: tiles.Location = null
let sharkEnemy: Sprite = null
let thinIce = false
let IsMove = false
let puffle: Sprite = null
tiles.setCurrentTilemap(tilemap`nivel6`)
puffle = sprites.create(assets.image`miImagen`, SpriteKind.Player)
IsMove = false
animation.runImageAnimation(
puffle,
assets.animation`Start0`,
130,
false
)
scene.cameraFollowSprite(puffle)
scaling.scaleToPercent(puffle, 24, ScaleDirection.Uniformly, ScaleAnchor.Middle)
tiles.placeOnRandomTile(puffle, assets.tile`miMosaico39`)
music.setVolume(150)
music.play(music.createSong(assets.song`initial`), music.PlaybackMode.InBackground)
music.setVolume(40)
music.play(music.createSong(assets.song`BGMusic`), music.PlaybackMode.LoopingInBackground)
timer.after(2000, function () {
    IsMove = true
    controller.moveSprite(puffle, 120, 120)
    thinIce = false
})
sharkEnemy = sprites.create(assets.image`sharkEnemi`, SpriteKind.Enemy)
scaling.scaleToPercent(sharkEnemy, 90, ScaleDirection.Uniformly, ScaleAnchor.Middle)
tiles.placeOnRandomTile(sharkEnemy, assets.tile`miMosaico`)
effects.blizzard.startScreenEffect()
sharkEnemy.follow(puffle, 95)
puffle.startEffect(effects.halo)
let encerrado = false
info.startCountdown(120)
game.onUpdate(function () {
    if (thinIce && !(encerrado)) {
        if (puffle.tileKindAt(TileDirection.Top, assets.tile`miMosaico7`) || puffle.tileKindAt(TileDirection.Top, assets.tile`miMosaico26`)) {
            if (puffle.tileKindAt(TileDirection.Bottom, assets.tile`miMosaico7`) || puffle.tileKindAt(TileDirection.Bottom, assets.tile`miMosaico26`)) {
                if (puffle.tileKindAt(TileDirection.Right, assets.tile`miMosaico7`) || puffle.tileKindAt(TileDirection.Right, assets.tile`miMosaico26`)) {
                    if (puffle.tileKindAt(TileDirection.Left, assets.tile`miMosaico7`) || puffle.tileKindAt(TileDirection.Left, assets.tile`miMosaico26`)) {
                        encerrado = true
                        IsMove = false
                        controller.moveSprite(puffle, 0, 0)
                        music.setVolume(70)
                        music.play(music.createSong(assets.song`dead`), music.PlaybackMode.InBackground)
                        music.setVolume(40)
                        animation.runImageAnimation(
                        puffle,
                        assets.animation`LoseAgua`,
                        100,
                        false
                        )
                        puffle.lifespan = 1800
                    }
                }
            }
        }
    }
})
game.onUpdateInterval(600, function () {
    if (puffle.x > sharkEnemy.x) {
        animation.runImageAnimation(
        sharkEnemy,
        assets.animation`SharkiDer`,
        100,
        true
        )
    } else if (puffle.x < sharkEnemy.x) {
        animation.runImageAnimation(
        sharkEnemy,
        assets.animation`SharkiIzq`,
        100,
        true
        )
    }
})
