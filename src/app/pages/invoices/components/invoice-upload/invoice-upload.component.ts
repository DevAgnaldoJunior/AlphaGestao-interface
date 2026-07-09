import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';


@Component({
  selector: 'app-invoice-upload',

  standalone: true,

  imports: [],

  templateUrl: 'invoice-upload.component.html',

  styleUrl: 'invoice-upload.component.css'
})
export class InvoiceUploadComponent {

  @Input()
  importing = false;


  @Output()
  importar = new EventEmitter<File>();


  selectedFile: File | null = null;

  mensagemErro = '';


  selecionarArquivo(
    event: Event
  ): void {

    this.mensagemErro = '';

    const input =
      event.target as HTMLInputElement;

    const file =
      input.files?.[0] ?? null;


    if (!file) {

      this.selectedFile = null;

      return;
    }


    const isPdf =
      file.type === 'application/pdf'
      ||
      file.name
        .toLowerCase()
        .endsWith('.pdf');


    if (!isPdf) {

      this.selectedFile = null;

      this.mensagemErro =
        'Selecione um arquivo PDF.';

      input.value = '';

      return;
    }


    this.selectedFile = file;
  }


  confirmarImportacao(): void {

    if (
      !this.selectedFile
      ||
      this.importing
    ) {

      return;
    }


    this.importar.emit(
      this.selectedFile
    );
  }


  formatarTamanho(
    bytes: number
  ): string {

    if (bytes < 1024) {

      return `${bytes} B`;
    }


    const kilobytes =
      bytes / 1024;


    if (kilobytes < 1024) {

      return `${kilobytes.toFixed(1)} KB`;
    }


    const megabytes =
      kilobytes / 1024;


    return `${megabytes.toFixed(1)} MB`;
  }

}