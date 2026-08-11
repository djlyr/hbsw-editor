<template>
    <div class="app">
        <main v-if="loading" class="loading">
            <div class="loader"></div>
        </main>
        <yee-stage v-else :meta-data="metaData" :x-ratio="xRatio" :y-ratio="yRatio" :full-page="true"></yee-stage>
    </div>
</template>

<script>
import Preloader from 'preloader'
import YeeStage from '@/modules/stage'
import viewport from '@/mixins/viewport'
import {loadMetaData} from '@/utils/metadata'
import {ParseImgsFromPages} from '@/utils/images'

const metaData = loadMetaData({preferLocalStorage: true})
const loader = Preloader({xhrImages: false})

ParseImgsFromPages(metaData.pages).forEach(img => loader.addImage(img))

export default {
    components: {YeeStage},
    mixins: [viewport],
    data() {
        return {
            metaData,
            loading: true,
            progressRatio: 0
        }
    },
    created() {
        loader.on('complete', this.onComplete)
        loader.load()
    },
    methods: {
        onComplete() {
            this.loading = false
        }
    }
}
</script>

<style lang="scss">
@import '../assets/scss/common';

@keyframes spin {
  0% { 
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes spin-reverse {
  0% { 
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(-360deg);
  }
}

.app {
    flex: 1;
    .loading {
        position: absolute;
        margin: auto;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #FFF;
    }
    .loader {
        flex-shrink: 0;
        width: 150px;
        height: 150px;
        border-radius: 50%;
        border: 3px solid transparent;
        border-top-color: #16a085;
        animation: spin 1.7s linear infinite;
        z-index: 11;
        
        &:before {
            content: "";
            position: absolute;
            top: 5px;
            left: 5px;
            right: 5px;
            bottom: 5px;
            border-radius: 50%;
            border: 3px solid transparent;
            border-top-color: #e74c3c;
            animation: spin-reverse .6s linear infinite;
        }
        
        &:after {
            content: "";
            position: absolute;
            top: 15px;
            left: 15px;
            right: 15px;
            bottom: 15px;
            border-radius: 50%;
            border: 3px solid transparent;
            border-top-color: #f9c922;
            animation: spin 1s linear infinite;
        }
    }
}
</style>
