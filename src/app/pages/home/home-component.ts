import { 
  Component, OnInit, OnDestroy, Inject, PLATFORM_ID, ViewChild, HostListener, AfterViewInit, Renderer2 
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';

import { UsuarioService } from '../../services/usuario.service';

import { MenuMasterComponent } from '../../components/menu-master/menu-master.component';
import { MedicineSearchComponent } from '../../components/medicamento-buscador-component/medicine-search-component';
import { PatientSearchComponent } from '../../components/patient-search/patient-search-component';
import { RecetasFavoritasComponent } from '../../components/recetas-favoritas-componet/recetas-favoritas-componet';
import { RecomendacionesFavoritaComponet } from '../../components/recomendaciones-favoritas-componet/recomendaciones-favoritas-componet';
import { NotificationMasterComponent } from '../../components/notificaciones-master-componet/notificaciones-master-componet';
import { StarRatingComponent } from '../../components/star-rating/star-rating-component';
import { FooterMasterComponent } from '../../components/footer-master/footer-master-component';

import { Notification } from '../../interfaces/notification.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MenuMasterComponent,
    MedicineSearchComponent,
    PatientSearchComponent,
    RecetasFavoritasComponent,
    RecomendacionesFavoritaComponet,
    NotificationMasterComponent,
    StarRatingComponent,
    FooterMasterComponent
  ],
  templateUrl: './home-component.html',
  styleUrls: ['./home-component.css'],
})
export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {

  @ViewChild('menuMaster') menuMaster!: MenuMasterComponent;

  nombreDoctor = '';
  ratingValue = 0;
  consultorios = ['Consultorio 1', 'Consultorio 2', 'Consultorio 3'];
  selectedConsultorio = this.consultorios[0];

  notificaciones: Notification[] = [
    {
      id: 1,
      type: 'info',
      title: 'Verificación pendiente',
      message: 'Aún no puedes recetar exitosamente porque tu cédula aún no está verificada',
      icon: 'info',
      time: 'Hace 2 minutos',
      unread: true,
      link: '/verificacion',
      actions: [{ action: 'view', label: 'Verificar cédula', icon: 'visibility' }]
    },
    {
      id: 2,
      type: 'info',
      title: 'Verificación pendiente',
      message: 'Tu identidad aún no está verificada exitosamente para recetar',
      icon: 'info',
      time: 'Hace 2 minutos',
      unread: true,
      link: '/verificacion',
      actions: [{ action: 'view', label: 'Verificar identidad', icon: 'visibility' }]
    },
    {
      id: 3,
      type: 'success',
      title: 'Receta pendiente',
      message: 'Tienes una receta pendiente de completar',
      icon: 'assignment',
      time: 'Hace 5 minutos',
      link: '/verificacion',
      unread: true,
      actions: [
        { action: 'view', label: 'Ir a receta', icon: 'visibility' }
      ]
    }
  ];

  showMobileNotifications = false;
  sidebarOpen = true;
  sidebarCollapsed = false;

  // Banderas de dispositivo optimizadas
  isMobile = false;
  isTablet = false;
  isDesktopSmall = false;
  isDesktopMedium = false;
  isDesktopLarge = false;
  is4K = false;
  isUltraWide = false;

  // Sistema de zoom mejorado
  currentZoomLevel = 1;
  baseZoomLevel = 1;
  adaptiveScale = 1;
  contentScale = 1;

  // Cache para optimización de rendimiento
  private _cachedContainerStyle: { [key: string]: string } | null = null;
  private _cachedMainColumnStyle: { [key: string]: string } | null = null;
  private _cachedNotificationsStyle: { [key: string]: string } | null = null;
  private _lastViewportWidth = 0;
  private _lastViewportHeight = 0;

  private isBrowser = false;
  private resizeListener?: () => void;
  private resizeTimeout?: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private usuarioService: UsuarioService,
    private router: Router,
    private renderer: Renderer2
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.nombreDoctor = this.usuarioService.getUsuario().nombre;
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.initializeResponsiveSystem();
      this.setupResizeListener();
      this.setupCustomScrollbars();
      this.preventHorizontalScroll();
    }
  }

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      setTimeout(() => {
        this.updateDeviceFlags();
        this.calculateAdaptiveScale();
        this.applyResponsiveLayout();
      }, 100);
    }
  }

  ngOnDestroy() {
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }
    this.restoreScrollSettings();
  }

  // ===== SISTEMA RESPONSIVE MEJORADO =====
  private initializeResponsiveSystem(): void {
    this.updateDeviceFlags();
    this.calculateAdaptiveScale();
    this.applyResponsiveLayout();
    this.setupViewportUnits();
  }

  private setupResizeListener(): void {
    this.resizeListener = () => {
      if (this.resizeTimeout) {
        clearTimeout(this.resizeTimeout);
      }
      
      this.resizeTimeout = setTimeout(() => {
        // Limpiar cache al cambiar viewport
        this.clearStyleCache();
        
        this.updateDeviceFlags();
        this.calculateAdaptiveScale();
        this.applyResponsiveLayout();
      }, 150);
    };
    
    window.addEventListener('resize', this.resizeListener);
  }

  private clearStyleCache(): void {
    this._cachedContainerStyle = null;
    this._cachedMainColumnStyle = null;
    this._cachedNotificationsStyle = null;
  }

  private updateDeviceFlags(): void {
    if (!this.isBrowser) return;
    
    const width = window.innerWidth;
    const height = window.innerHeight;
    const ratio = width / height;
    
    // Breakpoints más precisos
    this.isMobile = width < 768;
    this.isTablet = width >= 768 && width < 1024;
    this.isDesktopSmall = width >= 1024 && width < 1280;
    this.isDesktopMedium = width >= 1280 && width < 1440;
    this.isDesktopLarge = width >= 1440 && width < 1920;
    this.is4K = width >= 1920 && width < 2560;
    this.isUltraWide = width >= 2560;
    
    // Auto-gestión de sidebar basada en dispositivo
    this.manageSidebarState();
    
    // Cerrar overlays móviles si cambió a desktop
    if (this.isDesktop && this.showMobileNotifications) {
      this.closeMobileNotifications();
    }
  }

  private manageSidebarState(): void {
    if (this.isMobile) {
      this.sidebarCollapsed = true;
      this.sidebarOpen = false;
    } else if (this.isTablet || this.isDesktopSmall) {
      this.sidebarCollapsed = true;
      this.sidebarOpen = true;
    } else {
      this.sidebarCollapsed = false;
      this.sidebarOpen = true;
    }
  }

  // ===== SISTEMA DE ESCALA ADAPTIVA MEJORADO =====
  private calculateAdaptiveScale(): void {
    if (!this.isBrowser) return;
    
    const width = window.innerWidth;
    const height = window.innerHeight;
    const aspectRatio = width / height;
    
    // Escalas base por tipo de dispositivo
    const scaleSettings = this.getScaleSettings(width, height);
    
    // Factor de ajuste por relación de aspecto
    const aspectFactor = this.calculateAspectFactor(aspectRatio);
    
    // Escala principal
    this.adaptiveScale = scaleSettings.base * aspectFactor;
    
    // Escala de contenido (puede ser diferente)
    this.contentScale = scaleSettings.content * aspectFactor;
    
    // Aplicar límites
    this.adaptiveScale = Math.max(scaleSettings.min, Math.min(scaleSettings.max, this.adaptiveScale));
    this.contentScale = Math.max(0.8, Math.min(1.5, this.contentScale));
    
    this.currentZoomLevel = this.adaptiveScale;
  }

  private getScaleSettings(width: number, height: number) {
    if (this.isMobile) {
      return {
        base: Math.min(1.0, width / 375), // Base en iPhone estándar
        content: Math.min(1.0, width / 375),
        min: 0.75,
        max: 1.2
      };
    }
    
    if (this.isTablet) {
      return {
        base: Math.min(1.1, width / 768),
        content: Math.min(1.0, width / 768),
        min: 0.85,
        max: 1.3
      };
    }
    
    if (this.isDesktopSmall) {
      return {
        base: Math.min(1.0, width / 1024),
        content: 1.0,
        min: 0.9,
        max: 1.1
      };
    }
    
    if (this.isDesktopMedium) {
      return {
        base: 1.0,
        content: 1.0,
        min: 0.95,
        max: 1.15
      };
    }
    
    if (this.isDesktopLarge) {
      return {
        base: Math.min(1.1, width / 1440),
        content: 1.05,
        min: 1.0,
        max: 1.25
      };
    }
    
    if (this.is4K) {
      return {
        base: Math.min(1.4, width / 1920),
        content: Math.min(1.3, width / 1920),
        min: 1.2,
        max: 1.8
      };
    }
    
    // Ultra-wide
    return {
      base: Math.min(1.6, width / 2560),
      content: Math.min(1.4, width / 2560),
      min: 1.4,
      max: 2.0
    };
  }

  private calculateAspectFactor(aspectRatio: number): number {
    // Ajustar escala basado en relación de aspecto
    if (aspectRatio < 1.2) { // Pantallas muy altas
      return 0.9;
    } else if (aspectRatio > 2.5) { // Pantallas muy anchas
      return 1.1;
    }
    return 1.0;
  }

  private applyResponsiveLayout(): void {
    if (!this.isBrowser) return;
    
    const root = document.documentElement;
    
    // Aplicar variables CSS dinámicas
    root.style.setProperty('--adaptive-scale', this.adaptiveScale.toString());
    root.style.setProperty('--content-scale', this.contentScale.toString());
    root.style.setProperty('--viewport-width', window.innerWidth + 'px');
    root.style.setProperty('--viewport-height', window.innerHeight + 'px');
    
    // Escalas de fuente adaptivas
    root.style.setProperty('--font-scale-small', (this.adaptiveScale * 0.875).toString());
    root.style.setProperty('--font-scale-normal', (this.adaptiveScale * 1).toString());
    root.style.setProperty('--font-scale-large', (this.adaptiveScale * 1.25).toString());
    
    // Aplicar transformación principal solo si es necesario
    if (this.shouldApplyTransform()) {
      this.applyMainTransform();
    } else {
      this.removeMainTransform();
    }
    
    // Configurar clases del layout
    this.updateLayoutClasses();
  }

  private shouldApplyTransform(): boolean {
    // Solo aplicar transform en resoluciones muy altas
    return this.is4K || this.isUltraWide;
  }

  private applyMainTransform(): void {
    const container = document.querySelector('.container-fluid') as HTMLElement;
    if (container) {
      this.renderer.setStyle(container, 'transform', `scale(${this.adaptiveScale})`);
      this.renderer.setStyle(container, 'transform-origin', 'top left');
      this.renderer.setStyle(container, 'width', `${100 / this.adaptiveScale}%`);
      this.renderer.setStyle(container, 'height', `${100 / this.adaptiveScale}%`);
    }
  }

  private removeMainTransform(): void {
    const container = document.querySelector('.container-fluid') as HTMLElement;
    if (container) {
      this.renderer.removeStyle(container, 'transform');
      this.renderer.removeStyle(container, 'transform-origin');
      this.renderer.removeStyle(container, 'width');
      this.renderer.removeStyle(container, 'height');
    }
  }

  private updateLayoutClasses(): void {
    const body = document.body;
    
    // Limpiar clases previas
    body.classList.remove(
      'layout-mobile', 'layout-tablet', 'layout-desktop-small',
      'layout-desktop-medium', 'layout-desktop-large', 'layout-4k', 'layout-ultrawide'
    );
    
    // Aplicar clase correspondiente
    if (this.isMobile) body.classList.add('layout-mobile');
    else if (this.isTablet) body.classList.add('layout-tablet');
    else if (this.isDesktopSmall) body.classList.add('layout-desktop-small');
    else if (this.isDesktopMedium) body.classList.add('layout-desktop-medium');
    else if (this.isDesktopLarge) body.classList.add('layout-desktop-large');
    else if (this.is4K) body.classList.add('layout-4k');
    else if (this.isUltraWide) body.classList.add('layout-ultrawide');
  }

  private setupViewportUnits(): void {
    // Corregir problemas con vh en móviles
    const setViewportHeight = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
  }

  // ===== GESTIÓN DE SCROLL MEJORADA =====
  private preventHorizontalScroll(): void {
    if (!this.isBrowser) return;
    
    this.renderer.setStyle(document.body, 'overflow-x', 'hidden');
    this.renderer.setStyle(document.documentElement, 'overflow-x', 'hidden');
  }

  private setupCustomScrollbars(): void {
    if (!this.isBrowser) return;
    
    const style = this.renderer.createElement('style');
    style.textContent = `
      /* Scrollbar personalizado */
      ::-webkit-scrollbar {
        width: ${this.getScrollbarWidth()}px;
        height: ${this.getScrollbarWidth()}px;
      }
      
      ::-webkit-scrollbar-track {
        background: rgba(0,0,0,0.05);
        border-radius: ${this.getScrollbarWidth() / 2}px;
      }
      
      ::-webkit-scrollbar-thumb {
        background: rgba(0,0,0,0.2);
        border-radius: ${this.getScrollbarWidth() / 2}px;
        transition: all 0.3s ease;
      }
      
      ::-webkit-scrollbar-thumb:hover {
        background: rgba(0,0,0,0.4);
      }
      
      /* Firefox */
      * {
        scrollbar-width: thin;
        scrollbar-color: rgba(0,0,0,0.2) rgba(0,0,0,0.05);
      }
    `;
    
    this.renderer.appendChild(document.head, style);
  }

  private getScrollbarWidth(): number {
    if (this.isMobile) return 4;
    if (this.isTablet) return 6;
    return 8;
  }

  private restoreScrollSettings(): void {
    if (!this.isBrowser) return;
    
    this.renderer.removeStyle(document.body, 'overflow-x');
    this.renderer.removeStyle(document.documentElement, 'overflow-x');
  }

  // ===== DIMENSIONES DINÁMICAS =====
  getSidebarWidth(): string {
    if (this.isMobile) return '0px';
    if (this.sidebarCollapsed) {
      if (this.isTablet) return '60px';
      if (this.isDesktopSmall) return '70px';
      if (this.isDesktopMedium) return '75px';
      if (this.isDesktopLarge) return '80px';
      if (this.is4K || this.isUltraWide) return '90px';
      return '70px';
    } else {
      if (this.isTablet) return '250px';
      if (this.isDesktopSmall) return '240px';
      if (this.isDesktopMedium) return '260px';
      if (this.isDesktopLarge) return '280px';
      if (this.is4K || this.isUltraWide) return '320px';
      return '280px';
    }
  }

  getNotificationsWidth(): string {
    if (!this.shouldShowNotifications()) return '0px';
    
    if (this.isDesktopLarge) return '300px';
    if (this.is4K) return '350px';
    if (this.isUltraWide) return '380px';
    return '300px';
  }

  getMainContentPadding(): string {
    if (this.isMobile) return '0.5rem';
    if (this.isTablet) return '1rem';
    if (this.isDesktopSmall) return '1rem';
    if (this.isDesktopMedium) return '1.25rem';
    if (this.isDesktopLarge) return '1.5rem';
    if (this.is4K || this.isUltraWide) return '2rem';
    return '1rem';
  }

  // ===== ESTILOS DINÁMICOS OPTIMIZADOS =====
  getContainerStyle(): { [key: string]: string } {
    const currentWidth = this.isBrowser ? window.innerWidth : 0;
    const currentHeight = this.isBrowser ? window.innerHeight : 0;
    
    // Cache hit - devolver valor cacheado si las dimensiones no cambiaron
    if (this._cachedContainerStyle && 
        this._lastViewportWidth === currentWidth && 
        this._lastViewportHeight === currentHeight) {
      return this._cachedContainerStyle;
    }

    const baseStyle: { [key: string]: string } = {
      'width': '100vw',
      'height': this.isMobileOrTablet ? 'auto' : '100vh',
      'min-height': '100vh',
      'overflow-x': 'hidden',
      'overflow-y': this.isMobileOrTablet ? 'auto' : 'hidden'
    };

    if (this.shouldApplyTransform()) {
      baseStyle['transform'] = `scale(${this.adaptiveScale})`;
      baseStyle['transform-origin'] = 'top left';
      baseStyle['width'] = `${100 / this.adaptiveScale}vw`;
      baseStyle['height'] = `${100 / this.adaptiveScale}vh`;
    }

    // Cachear resultado
    this._cachedContainerStyle = baseStyle;
    this._lastViewportWidth = currentWidth;
    this._lastViewportHeight = currentHeight;

    return baseStyle;
  }

  getMainColumnStyle(): { [key: string]: string } {
    if (this._cachedMainColumnStyle) {
      return this._cachedMainColumnStyle;
    }

    const style = {
      'flex': '1',
      'min-width': '0',
      'height': this.isMobileOrTablet ? 'auto' : '100vh',
      'overflow-y': 'auto',
      'overflow-x': 'hidden',
      'padding': this.getMainContentPadding()
    };

    this._cachedMainColumnStyle = style;
    return style;
  }

  getNotificationsColumnStyle(): { [key: string]: string } {
    const shouldShow = this.shouldShowNotifications();
    const width = shouldShow ? this.getNotificationsWidth() : '0px';
    
    return {
      'width': width,
      'min-width': width,
      'max-width': width,
      'display': shouldShow ? 'flex' : 'none',
      'flex-shrink': '0',
      'flex-direction': 'column',
      'height': '100vh',
      'overflow-y': shouldShow ? 'auto' : 'hidden',
      'overflow-x': 'hidden',
      'background-color': shouldShow ? '#f8f9fa' : 'transparent',
      'border-left': shouldShow ? '1px solid #dee2e6' : 'none',
      'transition': 'width 0.3s ease, min-width 0.3s ease'
    };
  }

  // ===== MÉTODOS DE VISIBILIDAD CORREGIDOS =====
  shouldShowNotifications(): boolean {
    // Solo mostrar si es desktop grande Y el panel del menu NO está abierto
    const isLargeScreen = this.isDesktopLarge || this.is4K || this.isUltraWide;
    
    // Verificación más robusta del estado del panel
    let menuNotificationPanelOpen = false;
    if (this.menuMaster) {
      try {
        menuNotificationPanelOpen = this.menuMaster.getNotificationPanelState() === true;
      } catch (error) {
        console.warn('Error al obtener estado del panel de notificaciones:', error);
        menuNotificationPanelOpen = false;
      }
    }
    
    return isLargeScreen && !menuNotificationPanelOpen;
  }

  shouldShowSidebarInline(): boolean {
    return !this.isMobile;
  }

  shouldShowMobileHeader(): boolean {
    return this.isMobile || this.isTablet;
  }

  // ===== SIDEBAR MANAGEMENT MEJORADO =====
  private updateSidebarState(collapsed?: boolean, open?: boolean): void {
    if (this.isMobile) {
      this.sidebarCollapsed = true;
      this.sidebarOpen = false;
      return;
    }

    if (collapsed !== undefined) {
      this.sidebarCollapsed = collapsed;
    }
    
    if (open !== undefined) {
      this.sidebarOpen = open;
    }
    
    // Mantener consistencia
    if (this.isTablet || this.isDesktopSmall) {
      this.sidebarOpen = true; // Siempre visible en tablet/desktop pequeño
    }
    
    if (!this.sidebarOpen && !this.isMobile) {
      this.sidebarCollapsed = true;
    }
  }

  toggleSidebar(): void {
    if (this.isMobile) return;
    this.updateSidebarState(!this.sidebarCollapsed);
  }

  setSidebarState(collapsed: boolean): void {
    if (this.isMobile) return;
    this.updateSidebarState(collapsed);
  }

  onSidebarToggle(open: boolean): void {
    this.updateSidebarState(undefined, open);
  }

  // ===== EVENTOS Y NAVEGACIÓN =====
  onMenuItemClick(): void {
    if (this.showMobileNotifications) {
      this.closeMobileNotifications();
    }
  }

  onNuevaRecetaClick(): void {
    this.router.navigate(['/nueva-receta']);
  }

  toggleMobileNotifications(): void {
    this.showMobileNotifications = !this.showMobileNotifications;
    this.updateBodyScroll();
  }

  closeMobileNotifications(): void {
    if (this.showMobileNotifications) {
      this.showMobileNotifications = false;
      this.updateBodyScroll();
    }
  }

  private updateBodyScroll(): void {
    if (this.isBrowser && this.isMobileOrTablet) {
      const overflow = this.showMobileNotifications ? 'hidden' : 'auto';
      this.renderer.setStyle(document.body, 'overflow', overflow);
    }
  }

  // ===== NOTIFICACIONES =====
  onNotificationAction(event: any): void {
    if (event?.notification && event?.action) {
      const { notification, action } = event;
      switch (action.action) {
        case 'clear_all':
          this.clearAllNotifications();
          break;
        case 'view':
          this.viewNotification(notification);
          break;
        case 'delete':
          this.deleteNotification(notification.id);
          break;
        case 'restock':
          this.restockMedicine(notification);
          break;
        case 'update':
          this.updateSystem();
          break;
      }
    }
  }

  isNotificationPanelOpen(): boolean {
    if (!this.menuMaster) return false;
    try {
      return this.menuMaster.getNotificationPanelState() === true;
    } catch (error) {
      console.warn('Error al verificar estado del panel:', error);
      return false;
    }
  }

  clearAllNotifications(): void {
    this.notificaciones = this.notificaciones.map(n => ({ ...n, unread: false }));
  }

  deleteNotification(id: number): void {
    this.notificaciones = this.notificaciones.filter(n => n.id !== id);
  }

  viewNotification(notification: Notification): void {
    const target = notification.link || '/';
    this.router.navigateByUrl(target);
    if (this.showMobileNotifications) {
      this.closeMobileNotifications();
    }
  }

  restockMedicine(notification: Notification): void {
    console.log('Reabastecer:', notification);
  }

  updateSystem(): void {
    console.log('Actualizar sistema');
  }

  onConsultorioSeleccionado(nombre: string): void {
    this.selectedConsultorio = nombre;
  }

  // ===== RATING =====
  onMenuRatingSelected(event: Event): void {
    const rating = (event.target as any)?.value || 0;
    this.submitRatingToServer(rating);
  }

  onRatingSelected(data: { rating: number, comment: string }): void {
    this.submitRatingToServer(data.rating);
  }

  submitRatingToServer(rating: number): void {
    console.log('Enviar rating al servidor:', rating);
    this.ratingValue = rating;
  }

  // ===== GETTERS PARA TEMPLATE =====
  get isDesktop(): boolean {
    return this.isDesktopSmall || this.isDesktopMedium || 
           this.isDesktopLarge || this.is4K || this.isUltraWide;
  }

  get isMobileOrTablet(): boolean {
    return this.isMobile || this.isTablet;
  }

  get mainLayoutClasses(): string {
    const classes = ['main-layout'];
    
    if (this.isMobile) classes.push('mobile-layout');
    if (this.isTablet) classes.push('tablet-layout');
    if (this.isDesktopSmall) classes.push('desktop-small-layout');
    if (this.isDesktopMedium) classes.push('desktop-medium-layout');
    if (this.isDesktopLarge) classes.push('desktop-large-layout');
    if (this.is4K) classes.push('4k-layout');
    if (this.isUltraWide) classes.push('ultrawide-layout');
    
    // Agregar clase para ocultar notificaciones cuando no deban mostrarse
    if (!this.shouldShowNotifications()) {
      classes.push('notifications-hidden');
    }
    
    return classes.join(' ');
  }

  get sidebarClasses(): string {
    const classes = ['sidebar-column'];
    
    if (this.sidebarCollapsed) classes.push('sidebar-collapsed');
    else classes.push('sidebar-expanded');
    
    return classes.join(' ');
  }

  // ===== TRACK BY FUNCTIONS =====
  trackByNotificationId(index: number, notif: Notification): number {
    return notif.id;
  }

  // ===== DEBUG METHODS =====
  getCurrentBreakpoint(): string {
    const zoomInfo = this.shouldApplyTransform() ? ` - Scale: ${this.adaptiveScale.toFixed(2)}x` : '';
    
    if (this.isMobile) return `Mobile (< 768px)${zoomInfo}`;
    if (this.isTablet) return `Tablet (768px - 1023px)${zoomInfo}`;
    if (this.isDesktopSmall) return `Desktop Small (1024px - 1279px)${zoomInfo}`;
    if (this.isDesktopMedium) return `Desktop Medium (1280px - 1439px)${zoomInfo}`;
    if (this.isDesktopLarge) return `Desktop Large (1440px - 1919px)${zoomInfo}`;
    if (this.is4K) return `4K (1920px - 2559px)${zoomInfo}`;
    if (this.isUltraWide) return `Ultra-wide (≥ 2560px)${zoomInfo}`;
    return 'Unknown';
  }

  getViewportInfo(): { width: number, height: number, breakpoint: string, scale: number } {
    return {
      width: this.isBrowser ? window.innerWidth : 0,
      height: this.isBrowser ? window.innerHeight : 0,
      breakpoint: this.getCurrentBreakpoint(),
      scale: this.adaptiveScale
    };
  }

  // ===== HOST LISTENER PARA OPTIMIZACIÓN =====
  @HostListener('window:orientationchange', ['$event'])
  onOrientationChange(event: any) {
    setTimeout(() => {
      this.clearStyleCache();
      this.updateDeviceFlags();
      this.calculateAdaptiveScale();
      this.applyResponsiveLayout();
    }, 200);
  }

  get unreadNotifications(): Notification[] {
    return this.notificaciones.filter(n => n.unread);
  }

  getTitleStyle(): { [key: string]: string } {
    return {
      'color': '#333',
      'font-weight': 'bold',
      'font-size': '1.2rem'
    };
  }

}