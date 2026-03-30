const SOUND_PATH = '/assets/sounds/knock.mp3';
const MAX_FLOATERS = 10;
const AUDIO_POOL_SIZE = 4;

Page({
  data: {
    meritCount: 0,
    incrementValue: 1,
    soundEnabled: true,
    vibrateEnabled: true,
    showSettings: false,
    floaters: [],
    isAnimating: false
  },

  audioPool: [],
  currentAudioIndex: 0,
  floaterIdCounter: 0,

  onLoad() {
    this.initAudioPool();
    this.loadSettings();
    this.initFloaters();
  },

  initAudioPool() {
    for (let i = 0; i < AUDIO_POOL_SIZE; i++) {
      const audio = wx.createInnerAudioContext();
      audio.src = SOUND_PATH;
      audio.volume = 0.8;
      this.audioPool.push(audio);
    }
  },

  loadSettings() {
    const meritCount = wx.getStorageSync('meritCount') || 0;
    const incrementValue = wx.getStorageSync('incrementValue') || 1;
    const soundEnabled = wx.getStorageSync('soundEnabled') !== false;
    const vibrateEnabled = wx.getStorageSync('vibrateEnabled') !== false;

    this.setData({
      meritCount,
      incrementValue,
      soundEnabled,
      vibrateEnabled
    });
  },

  initFloaters() {
    const floaters = [];
    for (let i = 0; i < MAX_FLOATERS; i++) {
      floaters.push({ id: i, active: false, left: 0, top: 0, value: 0, duration: 0 });
    }
    this.setData({ floaters });
  },

  onFishTap() {
    const { incrementValue, soundEnabled, vibrateEnabled } = this.data;
    const newMerit = this.data.meritCount + incrementValue;

    this.setData({
      meritCount: newMerit,
      isAnimating: true
    });

    wx.setStorageSync('meritCount', newMerit);

    if (soundEnabled) {
      this.playSound();
    }

    if (vibrateEnabled) {
      wx.vibrateShort({ type: 'light' });
    }

    this.spawnFloater(incrementValue);

    setTimeout(() => {
      this.setData({ isAnimating: false });
    }, 150);
  },

  playSound() {
    const audio = this.audioPool[this.currentAudioIndex];
    audio.stop();
    audio.play();

    this.currentAudioIndex = (this.currentAudioIndex + 1) % AUDIO_POOL_SIZE;
  },

  spawnFloater(value) {
    const { floaters } = this.data;

    let floaterIndex = floaters.findIndex(f => !f.active);

    if (floaterIndex === -1) {
      floaterIndex = 0;
    }

    const screenWidth = wx.getSystemInfoSync().windowWidth;
    const screenHeight = wx.getSystemInfoSync().windowHeight;

    const baseX = screenWidth / 2;
    const baseY = screenHeight / 2 - 100;

    const randomOffsetX = (Math.random() - 0.5) * 120;
    const randomOffsetY = (Math.random() - 0.5) * 60;

    const floater = {
      id: this.floaterIdCounter++,
      active: true,
      left: baseX + randomOffsetX,
      top: baseY + randomOffsetY,
      value: value,
      duration: 1.2
    };

    floaters[floaterIndex] = floater;
    this.setData({ floaters });

    setTimeout(() => {
      const updatedFloaters = this.data.floaters.map((f, i) => {
        if (i === floaterIndex) {
          return { ...f, active: false };
        }
        return f;
      });
      this.setData({ floaters: updatedFloaters });
    }, 1200);
  },

  onSettingsTap() {
    this.setData({ showSettings: true });
  },

  onCloseSettings() {
    this.setData({ showSettings: false });
  },

  stopPropagation() {},

  onIncrementChange(e) {
    const value = parseInt(e.currentTarget.dataset.value, 10);
    this.setData({ incrementValue: value });
    wx.setStorageSync('incrementValue', value);
  },

  onSoundChange(e) {
    const soundEnabled = e.detail.value;
    this.setData({ soundEnabled });
    wx.setStorageSync('soundEnabled', soundEnabled);
  },

  onVibrateChange(e) {
    const vibrateEnabled = e.detail.value;
    this.setData({ vibrateEnabled });
    wx.setStorageSync('vibrateEnabled', vibrateEnabled);
  },

  onResetTap() {
    wx.showModal({
      title: '重置功德',
      content: '确定要重置所有功德吗？',
      confirmText: '确定',
      cancelText: '取消',
      confirmColor: '#8B7355',
      success: (res) => {
        if (res.confirm) {
          this.setData({ meritCount: 0 });
          wx.setStorageSync('meritCount', 0);
        }
      }
    });
  },

  onUnload() {
    this.audioPool.forEach(audio => {
      audio.stop();
      audio.destroy();
    });
    this.audioPool = [];
  }
});
