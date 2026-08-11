<template>
  <div class="w-music" :class="{playing: !isEditMode && playing}" @click="switchPlayStatus" :style="formatElementStyle(styleObj)">
      <i class="icon icon-music2"></i>
      <audio ref="audio" v-if="!isEditMode" :src="music" loop :autoplay="autoplay"></audio>
  </div>
</template>

<script>
import element from '@/mixins/element'
import Debug from '@/utils/debug'

function formatElementStyle({width = 30, height = 30, top = 330, left = 15, zIndex = 1000, color = '#000000' }) {
    return {
        zIndex,
        color,
        width: `${width}px`,
        height: `${height}px`,
        top: `${this.calcYAttr(top)}px`, 
        left: `${this.calcXAttr(left)}px`,
    }
}

export default {
    name: 'w-music',
    mixins: [element],
    props: {
        music: String,
        autoplay: Boolean
    },
    data () {
        return {
            playing: this.autoplay
        }
    },
    methods: {
        formatElementStyle,
        play() {
            const {isEditMode, $refs: {audio}} = this
            if (isEditMode || !audio) return false
            const played = audio.play()
            if (played && played.catch) {
                played.catch(e => {
                    Debug.error(e)
                    this.playing = false
                })
            }
            this.playing = true
        },
        pause() {
            const {isEditMode, $refs: {audio}} = this
            if (isEditMode || !audio) return false
            audio.pause()
            this.playing = false
        },
        switchPlayStatus() {
            this.playing ? this.pause() : this.play()
        }
    }
}
</script>

<style lang="scss" scoped>
@keyframes rotate {
    from {
        transform: rotateZ(0);
    }
    to {
        transform: rotateZ(360deg);
    }
}
.w-music {
    position: absolute;
    display: flex;
    outline: none;
    user-select: none;
    font-size: 26px;
    align-items: center;
    justify-content: center;
    transform-origin: center center;
    &.playing {
        animation: rotate infinite 4s linear;
    }
}
</style>